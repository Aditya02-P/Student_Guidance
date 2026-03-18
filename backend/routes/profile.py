from flask import Blueprint, request, jsonify
from models import db, Profile
from routes.auth import token_required

profile_bp = Blueprint('profile', __name__)


@profile_bp.route('', methods=['GET'])
@token_required
def get_profile(current_user):
    """Get user's profile."""
    profile = Profile.query.filter_by(user_id=current_user.id).first()
    
    if not profile:
        # Create profile if it doesn't exist
        profile = Profile(user_id=current_user.id)
        db.session.add(profile)
        db.session.commit()
    
    return jsonify({
        'profile': profile.to_dict()
    }), 200


@profile_bp.route('', methods=['PUT'])
@token_required
def update_profile(current_user):
    """Update user's profile."""
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    profile = Profile.query.filter_by(user_id=current_user.id).first()
    
    if not profile:
        profile = Profile(user_id=current_user.id)
        db.session.add(profile)
    
    # Update fields if provided
    if 'university' in data:
        profile.university = data['university']
    if 'degree' in data:
        profile.degree = data['degree']
    if 'year' in data:
        profile.year = data['year']
    if 'target_role' in data:
        profile.target_role = data['target_role']
    if 'current_skills' in data:
        profile.set_skills_list(data['current_skills'])
    if 'github_link' in data:
        profile.github_link = data['github_link']
    if 'linkedin_link' in data:
        profile.linkedin_link = data['linkedin_link']
    
    # Update user name if provided
    if 'name' in data:
        current_user.name = data['name']
    
    db.session.commit()
    
    return jsonify({
        'message': 'Profile updated successfully',
        'profile': profile.to_dict()
    }), 200
