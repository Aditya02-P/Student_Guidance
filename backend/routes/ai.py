from flask import Blueprint, request, jsonify
from models import Profile
from routes.auth import token_required
from services.gemini_service import generate_career_roadmap, analyze_job_trends

ai_bp = Blueprint('ai', __name__)


@ai_bp.route('/career-path', methods=['POST'])
@token_required
def get_career_path(current_user):
    """Generate a career roadmap using AI."""
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    goal = data.get('goal')
    
    if not goal:
        return jsonify({'error': 'Goal is required'}), 400
    
    # Get user profile for context
    profile = Profile.query.filter_by(user_id=current_user.id).first()
    profile_data = profile.to_dict() if profile else {}
    
    # Generate roadmap using Gemini
    roadmap = generate_career_roadmap(goal, profile_data)
    
    return jsonify({
        'roadmap': roadmap,
        'goal': goal
    }), 200


@ai_bp.route('/job-trends', methods=['POST'])
@token_required
def get_job_trends(current_user):
    """Analyze job market trends using AI."""
    data = request.get_json() or {}
    
    # Get target role from request or user profile
    target_role = data.get('target_role')
    
    if not target_role:
        profile = Profile.query.filter_by(user_id=current_user.id).first()
        if profile and profile.target_role:
            target_role = profile.target_role
        else:
            target_role = "Software Developer"
    
    # Analyze trends using Gemini
    trends = analyze_job_trends(target_role)
    
    return jsonify({
        'trends': trends,
        'target_role': target_role
    }), 200
