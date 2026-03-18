from flask import Blueprint, request, jsonify
from models import db, Note
from routes.auth import token_required

notes_bp = Blueprint('notes', __name__)


@notes_bp.route('', methods=['GET'])
@token_required
def get_notes(current_user):
    """Get all notes for current user."""
    notes = Note.query.filter_by(user_id=current_user.id).order_by(Note.updated_at.desc()).all()
    
    return jsonify({
        'notes': [note.to_dict() for note in notes]
    }), 200


@notes_bp.route('', methods=['POST'])
@token_required
def create_note(current_user):
    """Create a new note."""
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    title = data.get('title', 'Untitled Note')
    content = data.get('content', '')
    
    note = Note(
        user_id=current_user.id,
        title=title,
        content=content
    )
    
    db.session.add(note)
    db.session.commit()
    
    return jsonify({
        'message': 'Note created successfully',
        'note': note.to_dict()
    }), 201


@notes_bp.route('/<int:note_id>', methods=['GET'])
@token_required
def get_note(current_user, note_id):
    """Get a specific note."""
    note = Note.query.filter_by(id=note_id, user_id=current_user.id).first()
    
    if not note:
        return jsonify({'error': 'Note not found'}), 404
    
    return jsonify({
        'note': note.to_dict()
    }), 200


@notes_bp.route('/<int:note_id>', methods=['PUT'])
@token_required
def update_note(current_user, note_id):
    """Update a note."""
    data = request.get_json()
    
    if not data:
        return jsonify({'error': 'No data provided'}), 400
    
    note = Note.query.filter_by(id=note_id, user_id=current_user.id).first()
    
    if not note:
        return jsonify({'error': 'Note not found'}), 404
    
    if 'title' in data:
        note.title = data['title']
    if 'content' in data:
        note.content = data['content']
    
    db.session.commit()
    
    return jsonify({
        'message': 'Note updated successfully',
        'note': note.to_dict()
    }), 200


@notes_bp.route('/<int:note_id>', methods=['DELETE'])
@token_required
def delete_note(current_user, note_id):
    """Delete a note."""
    note = Note.query.filter_by(id=note_id, user_id=current_user.id).first()
    
    if not note:
        return jsonify({'error': 'Note not found'}), 404
    
    db.session.delete(note)
    db.session.commit()
    
    return jsonify({
        'message': 'Note deleted successfully'
    }), 200
