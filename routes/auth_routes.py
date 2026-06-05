import token
from flask import Blueprint, request, jsonify
import numpy as np
import face_recognition
from datetime import datetime

from services.auth_service import create_token
from utils.image_utils import base64_to_image, extract_encoding
from models.user_model import create_user, find_user
from database.mongo import db   # ✅ USE YOUR mongo.py

auth_bp = Blueprint("auth", __name__)

attendance_collection = db.attendance


# ---------------- SIGNUP ----------------
@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.json

    image = base64_to_image(data["image"])
    encoding = extract_encoding(image)

    if encoding is None:
        return jsonify({"msg": "No face detected"}), 400

    if find_user(data["email"]):
        return jsonify({"msg": "User already exists"}), 400

    create_user(
        data["name"],
        data["email"],
        data["password"],
        data["role"],
        encoding      # stored as list inside model
    )

    return jsonify({"msg": "Signup successful"}), 200


# ---------------- LOGIN ----------------
@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json

    email = data.get("email")
    image = data.get("image")

    # 1️⃣ FETCH USER FIRST
    user = find_user(email)

    if not user:
        return jsonify({"error": "User not found"}), 404

    # 2️⃣ VERIFY FACE
    image = base64_to_image(image)
    encoding = extract_encoding(image)

    if encoding is None:
        return jsonify({"error": "Face not detected"}), 400

    stored_encoding = np.array(user["face_encoding"])
    encoding = np.array(encoding)

    match = face_recognition.compare_faces(
        [stored_encoding], encoding
    )[0]

    if not match:
        return jsonify({"error": "Face not matched"}), 401

    # 3️⃣ CREATE TOKEN (NOW user EXISTS)
    token = create_token(user["_id"], user["role"])

    # 4️⃣ RETURN JSON-SAFE RESPONSE
    return jsonify({
        "message": "Login successful",
        "token": token,
        "role": user["role"],
        "email": user["email"]
    }), 200





