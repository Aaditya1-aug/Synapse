from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from database.mongo import db

teacher_attendance_bp = Blueprint("teacher_attendance", __name__)

attendance_collection = db.attendance


@teacher_attendance_bp.route("/teacher/attendance", methods=["GET"])
@jwt_required()
def get_teacher_attendance():
    print("AUTH HEADER:", request.headers.get("Authorization"))
    # JWT identity = email (as used during login)
    email = get_jwt_identity()

    records = list(
        attendance_collection.find(
            {"email": email},
            {"_id": 0}
        )
    )

    return jsonify({
        "attendance": records
    }), 200
    

