from flask import Blueprint, request, jsonify
from models import Profile
from routes.auth import token_required

resume_bp = Blueprint('resume', __name__)


@resume_bp.route('/analyze', methods=['POST'])
@token_required
def analyze_resume(current_user):
    """Analyze resume text against user's profile skills."""
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    resume_text = data.get('resume_text', '').lower()
    
    if not resume_text:
        return jsonify({'error': 'Resume text is required'}), 400
    
    # Get user's skills from profile
    profile = Profile.query.filter_by(user_id=current_user.id).first()
    
    if not profile:
        return jsonify({'error': 'Profile not found. Please set up your profile first.'}), 404
    
    user_skills = profile.get_skills_list()
    
    if not user_skills:
        return jsonify({
            'error': 'No skills in profile. Please add your skills to your profile first.',
            'score': 0,
            'matched': [],
            'missing': []
        }), 200
    
    # Analyze resume
    matched_skills = []
    missing_skills = []
    
    for skill in user_skills:
        skill_lower = skill.lower()
        if skill_lower in resume_text:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)
    
    # Calculate score
    total_skills = len(user_skills)
    matched_count = len(matched_skills)
    score = round((matched_count / total_skills) * 100) if total_skills > 0 else 0
    
    # Generate suggestions
    suggestions = []
    if missing_skills:
        suggestions.append(f"Consider adding these skills to your resume: {', '.join(missing_skills[:3])}")
    if score < 50:
        suggestions.append("Your resume could benefit from more skill keywords relevant to your target role.")
    if score >= 80:
        suggestions.append("Great job! Your resume shows strong alignment with your skill set.")
    
    return jsonify({
        'score': score,
        'matched': matched_skills,
        'missing': missing_skills,
        'total_skills': total_skills,
        'suggestions': suggestions
    }), 200
