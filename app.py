from flask import Flask
from flask_cors import CORS
from flask_login import LoginManager # type: ignore
from config import JWT_SECRET_KEY
from extensions import jwt, cors
from routes.auth_routes import auth_bp
from routes.teacher_routes import teacher_bp
from routes.admin_routes import admin_bp
from routes.teacher_attendance import teacher_attendance_bp
from models.user_model import create_user, find_user


app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = JWT_SECRET_KEY

# Extensions
CORS(app)
jwt.init_app(app)
cors.init_app(app)

login_manager = LoginManager()
login_manager.init_app(app)

@login_manager.user_loader
def load_user(user_id):
    return find_user(user_id)

# Blueprints
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(teacher_bp, url_prefix="/api/teacher")
app.register_blueprint(admin_bp, url_prefix="/api/admin")
app.register_blueprint(teacher_attendance_bp, url_prefix="/api")

if __name__ == "__main__":
    app.run(debug=True)
