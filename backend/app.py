import os
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from models import db

# Load environment variables
load_dotenv()

def create_app():
    """Application factory for Flask app."""
    app = Flask(__name__)
    
    # Configuration
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key')
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    # Initialize extensions
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    db.init_app(app)
    
    # Register blueprints
    from routes.auth import auth_bp
    from routes.profile import profile_bp
    from routes.notes import notes_bp
    from routes.ai import ai_bp
    from routes.resume import resume_bp
    from routes.projects import projects_bp
    
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(profile_bp, url_prefix='/api/profile')
    app.register_blueprint(notes_bp, url_prefix='/api/notes')
    app.register_blueprint(ai_bp, url_prefix='/api/ai')
    app.register_blueprint(resume_bp, url_prefix='/api/resume')
    app.register_blueprint(projects_bp, url_prefix='/api/projects')
    
    # Create database tables
    with app.app_context():
        db.create_all()
    
    # Health check route
    @app.route('/api/health')
    def health_check():
        return {'status': 'healthy', 'message': 'Student Guidance Platform API'}
    
    return app


if __name__ == '__main__':
    app = create_app()
    print("🚀 Starting Student Guidance Platform Backend...")
    print("📍 API running at http://localhost:5000")
    print("📚 Endpoints:")
    print("   - POST /api/auth/register")
    print("   - POST /api/auth/login")
    print("   - GET  /api/auth/me")
    print("   - GET/PUT /api/profile")
    print("   - GET/POST /api/notes")
    print("   - POST /api/ai/career-path")
    print("   - POST /api/ai/job-trends")
    print("   - POST /api/resume/analyze")
    app.run(debug=True, port=5000)
