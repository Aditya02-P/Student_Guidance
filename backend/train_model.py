"""
ML Resume Role Predictor — Training Script
==========================================
Run this script ONCE to train the model and save it to model.pkl.

Usage (from inside the backend/ directory with venv activated):
    python train_model.py

Output:
    model.pkl  — contains (LogisticRegression classifier, MultiLabelBinarizer)
"""

import pickle
from sklearn.preprocessing import MultiLabelBinarizer
from sklearn.linear_model import LogisticRegression

# ---------------------------------------------------------------------------
# Training Data
# Each entry: (list_of_skills  →  job_role_label)
# ---------------------------------------------------------------------------

X_train = [
    # ── Data & AI ──────────────────────────────────────────────────────────
    ["python", "sql", "machine learning", "pandas", "numpy"],
    ["python", "sql", "machine learning", "scikit-learn"],
    ["sql", "python", "visualization", "tableau", "excel"],
    ["sql", "python", "data analysis", "power bi"],
    ["python", "deep learning", "tensorflow", "keras", "neural networks"],
    ["python", "deep learning", "pytorch", "computer vision"],
    ["r", "statistics", "data analysis", "regression"],
    ["r", "statistics", "bayesian", "data science"],
    ["python", "nlp", "bert", "text processing", "machine learning"],
    ["python", "machine learning", "mlops", "airflow", "feature engineering"],

    # ── Web Development ─────────────────────────────────────────────────────
    ["html", "css", "javascript"],
    ["html", "css", "javascript", "bootstrap"],
    ["html", "css", "react", "javascript", "nodejs"],
    ["html", "css", "react", "redux", "typescript"],
    ["html", "css", "angular", "typescript", "nodejs"],
    ["php", "mysql", "javascript", "html", "css"],
    ["html", "css", "vuejs", "javascript"],

    # ── Backend Development ─────────────────────────────────────────────────
    ["python", "flask", "sql", "rest api"],
    ["python", "django", "postgresql", "rest api"],
    ["java", "spring", "mysql", "hibernate"],
    ["java", "spring boot", "microservices", "kafka"],
    ["c#", "asp.net", "sqlserver", "entity framework"],
    ["nodejs", "express", "mongodb", "rest api"],
    ["golang", "microservices", "grpc", "postgresql"],

    # ── Game / AR / VR ──────────────────────────────────────────────────────
    ["c++", "unity", "blender", "game development"],
    ["unity", "blender", "c#", "3d modeling"],
    ["unreal engine", "c++", "3d modeling", "game development"],
    ["unity", "c#", "ar", "vr", "augmented reality"],
    ["unreal engine", "c++", "vr", "virtual reality"],

    # ── Mobile Development ──────────────────────────────────────────────────
    ["java", "android", "xml", "firebase"],
    ["kotlin", "android", "firebase", "jetpack compose"],
    ["swift", "ios", "xcode", "swiftui"],
    ["flutter", "dart", "firebase", "mobile"],
    ["react native", "javascript", "mobile", "firebase"],

    # ── Cloud & DevOps ──────────────────────────────────────────────────────
    ["aws", "docker", "kubernetes", "terraform"],
    ["aws", "ec2", "s3", "lambda", "cloud"],
    ["azure", "ci/cd", "devops", "pipelines"],
    ["azure", "devops", "kubernetes", "helm"],
    ["gcp", "terraform", "cloud architecture", "bigquery"],
    ["docker", "kubernetes", "jenkins", "ci/cd", "linux"],

    # ── Cybersecurity ───────────────────────────────────────────────────────
    ["networking", "linux", "firewall", "wireshark"],
    ["penetration testing", "python", "cybersecurity", "kali linux"],
    ["ethical hacking", "malware analysis", "reverse engineering"],
    ["cybersecurity", "siem", "soc", "incident response"],
    ["cryptography", "network security", "linux", "firewall"],

    # ── UI/UX Design ────────────────────────────────────────────────────────
    ["figma", "adobe xd", "prototyping", "wireframing"],
    ["sketch", "wireframing", "user research", "figma"],
    ["figma", "user research", "usability testing", "design thinking"],

    # ── Blockchain ──────────────────────────────────────────────────────────
    ["solidity", "ethereum", "smart contracts", "web3"],
    ["blockchain", "web3", "nfts", "solidity"],
    ["solidity", "hardhat", "ethereum", "defi"],

    # ── Others ──────────────────────────────────────────────────────────────
    ["excel", "finance", "accounting", "financial modeling"],
    ["marketing", "seo", "content writing", "google analytics"],
    ["salesforce", "crm", "customer support", "hubspot"],
    ["ml ops", "docker", "kubernetes", "python", "machine learning"],
]

y_train = [
    # Data & AI
    "Data Scientist",
    "Data Scientist",
    "Data Analyst",
    "Data Analyst",
    "AI Engineer",
    "AI Engineer",
    "Statistician",
    "Statistician",
    "NLP Engineer",
    "ML Engineer",

    # Web
    "Web Developer",
    "Web Developer",
    "Full Stack Developer",
    "Full Stack Developer",
    "Full Stack Developer",
    "Backend Developer",
    "Web Developer",

    # Backend
    "Backend Developer",
    "Backend Developer",
    "Java Developer",
    "Java Developer",
    "C# Developer",
    "Backend Developer",
    "Backend Developer",

    # Game/AR/VR
    "Game Developer",
    "Game Developer",
    "Unreal Engine Developer",
    "AR/VR Developer",
    "AR/VR Developer",

    # Mobile
    "Android Developer",
    "Android Developer",
    "iOS Developer",
    "Mobile Developer",
    "Mobile Developer",

    # Cloud & DevOps
    "Cloud Engineer",
    "Cloud Engineer",
    "DevOps Engineer",
    "DevOps Engineer",
    "Cloud Architect",
    "DevOps Engineer",

    # Cybersecurity
    "Network Security Engineer",
    "Cybersecurity Analyst",
    "Ethical Hacker",
    "Cybersecurity Analyst",
    "Network Security Engineer",

    # UI/UX
    "UI/UX Designer",
    "UI/UX Designer",
    "UI/UX Designer",

    # Blockchain
    "Blockchain Developer",
    "Blockchain Developer",
    "Blockchain Developer",

    # Others
    "Financial Analyst",
    "Digital Marketing Specialist",
    "CRM Specialist",
    "ML Engineer",
]


# ---------------------------------------------------------------------------
# Encode + Train
# ---------------------------------------------------------------------------

mlb = MultiLabelBinarizer()
X_train_enc = mlb.fit_transform(X_train)

clf = LogisticRegression(max_iter=2000, solver="lbfgs")
clf.fit(X_train_enc, y_train)

# ---------------------------------------------------------------------------
# Persist: save BOTH clf and mlb together so the Flask API can reload them
# ---------------------------------------------------------------------------

MODEL_PATH = "model.pkl"
with open(MODEL_PATH, "wb") as f:
    pickle.dump((clf, mlb), f)

print(f"✅ Model trained and saved as {MODEL_PATH}")
print(f"   Classes  : {len(clf.classes_)} job roles")
print(f"   Features : {len(mlb.classes_)} unique skills")
print(f"   Samples  : {len(X_train)} training examples")
