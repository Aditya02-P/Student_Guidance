from flask import Blueprint, request, jsonify
import pickle
import os
import re

resume_bp = Blueprint('resume', __name__)

# ---------------------------------------------------------------------------
# Load Model & Encoder at startup
# ---------------------------------------------------------------------------

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'model.pkl')
_clf = None
_mlb = None


def _load_model():
    global _clf, _mlb
    if _clf is None or _mlb is None:
        try:
            with open(MODEL_PATH, 'rb') as f:
                _clf, _mlb = pickle.load(f)
        except FileNotFoundError:
            raise RuntimeError(
                "model.pkl not found. Please run 'python train_model.py' "
                "inside the backend/ directory first."
            )
    return _clf, _mlb


# ---------------------------------------------------------------------------
# Skill data: maps each role to its canonical skill set (for gap analysis)
# ---------------------------------------------------------------------------

ROLE_SKILLS = {
    "Data Scientist":            ["python", "sql", "machine learning", "pandas", "numpy", "scikit-learn"],
    "Data Analyst":              ["sql", "python", "visualization", "tableau", "excel", "power bi"],
    "AI Engineer":               ["python", "deep learning", "tensorflow", "keras", "neural networks"],
    "ML Engineer":               ["python", "machine learning", "mlops", "airflow", "feature engineering"],
    "NLP Engineer":              ["python", "nlp", "bert", "text processing", "machine learning"],
    "Statistician":              ["r", "statistics", "data analysis", "regression", "bayesian"],
    "Web Developer":             ["html", "css", "javascript", "bootstrap"],
    "Full Stack Developer":      ["html", "css", "react", "javascript", "nodejs", "redux"],
    "Backend Developer":         ["python", "flask", "sql", "rest api", "nodejs", "express"],
    "Java Developer":            ["java", "spring", "mysql", "hibernate", "microservices"],
    "C# Developer":              ["c#", "asp.net", "sqlserver", "entity framework"],
    "Game Developer":            ["c++", "unity", "blender", "game development"],
    "AR/VR Developer":           ["unity", "c#", "ar", "vr", "augmented reality"],
    "Unreal Engine Developer":   ["unreal engine", "c++", "3d modeling", "game development"],
    "Android Developer":         ["java", "kotlin", "android", "firebase", "jetpack compose"],
    "iOS Developer":             ["swift", "ios", "xcode", "swiftui"],
    "Mobile Developer":          ["flutter", "dart", "react native", "firebase", "mobile"],
    "Cloud Engineer":            ["aws", "docker", "kubernetes", "terraform", "ec2", "s3"],
    "DevOps Engineer":           ["docker", "kubernetes", "jenkins", "ci/cd", "linux", "azure"],
    "Cloud Architect":           ["gcp", "terraform", "cloud architecture", "bigquery", "aws"],
    "Network Security Engineer": ["networking", "linux", "firewall", "wireshark", "cryptography"],
    "Cybersecurity Analyst":     ["penetration testing", "python", "cybersecurity", "kali linux", "siem"],
    "Ethical Hacker":            ["ethical hacking", "malware analysis", "reverse engineering", "kali linux"],
    "UI/UX Designer":            ["figma", "adobe xd", "prototyping", "wireframing", "user research"],
    "Blockchain Developer":      ["solidity", "ethereum", "smart contracts", "web3", "hardhat", "defi"],
    "Financial Analyst":         ["excel", "finance", "accounting", "financial modeling"],
    "Digital Marketing Specialist": ["marketing", "seo", "content writing", "google analytics"],
    "CRM Specialist":            ["salesforce", "crm", "customer support", "hubspot"],
}


# ---------------------------------------------------------------------------
# Helper: extract skills from raw resume text
# ---------------------------------------------------------------------------

def extract_skills(text: str, mlb) -> list[str]:
    """
    Scan raw text for any skill token known to the trained encoder.
    Returns a deduplicated list of matched skills (lowercase).
    """
    text_lower = text.lower()
    # Normalise whitespace / punctuation for better matching
    text_normalised = re.sub(r'[^\w\s/+#.]', ' ', text_lower)

    found = set()
    for skill in mlb.classes_:
        # Match skill as a whole word / phrase so "r" doesn't match "react"
        pattern = r'(?<![a-z0-9])' + re.escape(skill) + r'(?![a-z0-9])'
        if re.search(pattern, text_normalised):
            found.add(skill)

    return sorted(found)


# ---------------------------------------------------------------------------
# Helper: gap analysis between found skills and target role's expected skills
# ---------------------------------------------------------------------------

def get_skill_gaps(predicted_role: str, found_skills: list[str]) -> list[str]:
    """
    Return up to 5 skills associated with `predicted_role` that the user
    did NOT mention in their resume.
    """
    expected = ROLE_SKILLS.get(predicted_role, [])
    found_set = set(found_skills)
    gaps = [s for s in expected if s not in found_set]
    return gaps[:5]


# ---------------------------------------------------------------------------
# Route: POST /api/resume/analyze
# Public endpoint — no auth token required
# ---------------------------------------------------------------------------

@resume_bp.route('/analyze', methods=['POST'])
def analyze_resume():
    """
    Accepts raw resume text and returns:
    - top_roles: top 3 predicted job roles with confidence scores
    - extracted_skills: list of skills parsed from the resume
    - skill_gaps: skills to learn to improve fit for the top role
    - warning: message if insufficient skills were detected
    """
    # --- Load model ---
    try:
        clf, mlb = _load_model()
    except RuntimeError as e:
        return jsonify({'error': str(e)}), 500

    # --- Validate input ---
    data = request.get_json()
    if not data:
        return jsonify({'error': 'No data provided'}), 400

    resume_text = data.get('resume_text', '')
    if not resume_text.strip():
        return jsonify({'error': 'Resume text is required'}), 400

    # --- Extract skills ---
    found_skills = extract_skills(resume_text, mlb)

    # Guard: need at least 2 recognisable skills for a meaningful prediction
    if len(found_skills) < 2:
        return jsonify({
            'top_roles': [],
            'extracted_skills': found_skills,
            'skill_gaps': [],
            'warning': (
                'Could not detect enough technical skills in the resume. '
                'Please ensure your resume contains relevant technical keywords '
                '(e.g. Python, SQL, React, AWS) for an accurate prediction.'
            )
        }), 200

    # --- Encode and predict ---
    X = mlb.transform([found_skills])
    proba = clf.predict_proba(X)[0]          # probability for each class
    classes = clf.classes_

    # Sort by probability descending, pick top 3
    ranked = sorted(zip(classes, proba), key=lambda x: x[1], reverse=True)
    top_3 = ranked[:3]

    top_roles = [
        {
            'role': role,
            'confidence': round(conf * 100)
        }
        for role, conf in top_3
        if conf > 0  # skip zero-probability roles
    ]

    # --- Skill gaps for the #1 predicted role ---
    best_role = top_3[0][0] if top_3 else None
    skill_gaps = get_skill_gaps(best_role, found_skills) if best_role else []

    return jsonify({
        'top_roles': top_roles,
        'extracted_skills': found_skills,
        'skill_gaps': skill_gaps,
        'warning': None
    }), 200
