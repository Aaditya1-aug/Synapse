from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

admin_bp = Blueprint("admin", __name__)

@admin_bp.route("/dashboard", methods=["GET"])
@jwt_required()
def dashboard():
    user = get_jwt_identity()
    if user["role"] != "admin":
        return jsonify({"msg": "Unauthorized"}), 403

    return jsonify({
        "features": [
            "View All Attendance",
            "Approve Leaves",
            "Issue Notices"
        ]
    })
