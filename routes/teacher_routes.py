from flask import Blueprint, request, jsonify
from database.mongo import db

import jwt
teacher_bp = Blueprint("teacher", __name__)

attendance = db.attendance
leaves = db.leaves
marks = db.marks
users = db.users

SECRET = "secret_key"

def token_required(f):
    def wrapper(*args, **kwargs):
        token = request.headers.get("Authorization", "").replace("Bearer ", "")
        if not token:
            return jsonify({"error": "Token missing"}), 401
        try:
            data = jwt.decode(token, SECRET, algorithms=["HS256"])
        except:
            return jsonify({"error": "Invalid token"}), 401
        return f(data, *args, **kwargs)
    wrapper.__name__ = f.__name__
    return wrapper

@teacher_bp.route("/attendance", methods=["GET"])
@token_required
def get_attendance(user_data):
    att = list(attendance.find({"email": user_data["email"]}, {"_id":0}))
    return jsonify(att)

@teacher_bp.route("/leave", methods=["POST"])
@token_required
def apply_leave(user_data):
    data = request.json
    leaves.insert_one({
        "teacherEmail": user_data["email"],
        "teacherName": user_data["email"],
        "date": data["date"],
        "reason": data["reason"],
        "status": "pending"
    })
    return jsonify({"message":"Leave applied"}),200

@teacher_bp.route("/marks", methods=["POST"])
@token_required
def upload_marks(user_data):
    data = request.json
    marks.insert_one({
        "teacherEmail": user_data["email"],
        "studentEmail": data["studentEmail"],
        "subject": data["subject"],
        "marks": data["marks"]
    })
    return jsonify({"message":"Marks uploaded"}),200
