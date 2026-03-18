from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import json

db = SQLAlchemy()

class User(db.Model):
    """User account model for authentication."""
    __tablename__ = 'user'
    
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    profile = db.relationship('Profile', backref='user', uselist=False, cascade='all, delete-orphan')
    notes = db.relationship('Note', backref='user', lazy=True, cascade='all, delete-orphan')
    projects = db.relationship('Project', backref='user', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'name': self.name,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class Profile(db.Model):
    """User profile with academic and career information."""
    __tablename__ = 'profile'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False, unique=True)
    university = db.Column(db.String(200))
    degree = db.Column(db.String(100))
    year = db.Column(db.String(20))
    target_role = db.Column(db.String(100))
    current_skills = db.Column(db.Text)  # JSON string
    github_link = db.Column(db.String(200))
    linkedin_link = db.Column(db.String(200))
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def get_skills_list(self):
        """Parse skills JSON string to list."""
        if self.current_skills:
            try:
                return json.loads(self.current_skills)
            except:
                return []
        return []
    
    def set_skills_list(self, skills):
        """Convert skills list to JSON string."""
        self.current_skills = json.dumps(skills) if skills else '[]'
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'university': self.university,
            'degree': self.degree,
            'year': self.year,
            'target_role': self.target_role,
            'current_skills': self.get_skills_list(),
            'github_link': self.github_link,
            'linkedin_link': self.linkedin_link,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }


class Project(db.Model):
    """User project portfolio entries."""
    __tablename__ = 'project'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    name = db.Column(db.String(200), nullable=False)
    problem_statement = db.Column(db.Text)
    description = db.Column(db.Text)
    tech_stack = db.Column(db.Text)          # JSON list of strings
    github_link = db.Column(db.String(300))
    live_demo_link = db.Column(db.String(300))
    status = db.Column(db.String(50), default='Completed')  # Completed | In Progress | Idea
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def get_tech_stack_list(self):
        if self.tech_stack:
            try:
                return json.loads(self.tech_stack)
            except:
                return []
        return []

    def set_tech_stack_list(self, stack):
        self.tech_stack = json.dumps(stack) if stack else '[]'

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'name': self.name,
            'problem_statement': self.problem_statement,
            'description': self.description,
            'tech_stack': self.get_tech_stack_list(),
            'github_link': self.github_link,
            'live_demo_link': self.live_demo_link,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
        }


class Note(db.Model):
    """User notes for interview prep and study materials."""
    __tablename__ = 'note'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'title': self.title,
            'content': self.content,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
