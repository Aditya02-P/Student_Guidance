from flask import Blueprint, request, jsonify
from models import db, Project
from routes.auth import token_required

projects_bp = Blueprint('projects', __name__)


@projects_bp.route('', methods=['GET'])
@token_required
def get_projects(current_user):
    """Get all projects for the current user, newest first."""
    projects = Project.query.filter_by(user_id=current_user.id)\
        .order_by(Project.created_at.desc()).all()
    return jsonify({'projects': [p.to_dict() for p in projects]}), 200


@projects_bp.route('', methods=['POST'])
@token_required
def create_project(current_user):
    """Create a new project."""
    data = request.get_json()
    if not data:
        return jsonify({'error': 'No data provided'}), 400

    name = data.get('name', '').strip()
    if not name:
        return jsonify({'error': 'Project name is required'}), 400

    project = Project(
        user_id=current_user.id,
        name=name,
        problem_statement=data.get('problem_statement', ''),
        description=data.get('description', ''),
        github_link=data.get('github_link', ''),
        live_demo_link=data.get('live_demo_link', ''),
        status=data.get('status', 'Completed'),
    )
    project.set_tech_stack_list(data.get('tech_stack', []))

    db.session.add(project)
    db.session.commit()
    return jsonify({'message': 'Project created', 'project': project.to_dict()}), 201


@projects_bp.route('/<int:project_id>', methods=['PUT'])
@token_required
def update_project(current_user, project_id):
    """Update an existing project."""
    project = Project.query.filter_by(id=project_id, user_id=current_user.id).first()
    if not project:
        return jsonify({'error': 'Project not found'}), 404

    data = request.get_json()
    if not data:
        return jsonify({'error': 'No data provided'}), 400

    if 'name' in data:
        project.name = data['name']
    if 'problem_statement' in data:
        project.problem_statement = data['problem_statement']
    if 'description' in data:
        project.description = data['description']
    if 'tech_stack' in data:
        project.set_tech_stack_list(data['tech_stack'])
    if 'github_link' in data:
        project.github_link = data['github_link']
    if 'live_demo_link' in data:
        project.live_demo_link = data['live_demo_link']
    if 'status' in data:
        project.status = data['status']

    db.session.commit()
    return jsonify({'message': 'Project updated', 'project': project.to_dict()}), 200


@projects_bp.route('/<int:project_id>', methods=['DELETE'])
@token_required
def delete_project(current_user, project_id):
    """Delete a project."""
    project = Project.query.filter_by(id=project_id, user_id=current_user.id).first()
    if not project:
        return jsonify({'error': 'Project not found'}), 404

    db.session.delete(project)
    db.session.commit()
    return jsonify({'message': 'Project deleted'}), 200
