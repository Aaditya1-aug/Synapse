from models.user_model import find_user
from services.attendance_service import mark_attendance_on_login
from utils.image_utils import base64_to_image
from utils.image_utils import extract_encoding
import face_recognition
import numpy as np
import jwt
from datetime import datetime, timedelta

def login_user(data):
    email = data.get("email")
    image_b64 = data.get("image")

    user = find_user(email)
    if not user:
        return None, "User not found"

    image = base64_to_image(image_b64)
    encoding = extract_encoding(image)
    if encoding is None:
        return None, "Face not detected"

    stored_encoding = np.array(user["face_encoding"])

    match = face_recognition.compare_faces(
        [stored_encoding],
        np.array(encoding),
        tolerance=0.45
    )

    if not match[0]:
        return None, "Face not matched"

    # 🔥 THIS WAS MISSING
    mark_attendance_on_login(str(user["_id"]))

    return user, None

SECRET_KEY = "secret123"

def create_token(user_id, role):
    payload = {
        "user_id": str(user_id),
        "role": role,
        "exp": datetime.utcnow() + timedelta(hours=24)
    }

    token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")

    return token