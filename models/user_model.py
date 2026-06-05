from database.mongo import db
from werkzeug.security import generate_password_hash

# SINGLE SOURCE OF TRUTH
users = db.users

def create_user(name, email, password, role, face_encoding):
    user = {
        "name": name,
        "email": email,
        "password": generate_password_hash(password),
        "role": role,
        "face_encoding": face_encoding
    }

    result = users.insert_one(user)
    print("✅ USER INSERTED WITH ID:", result.inserted_id)

    return result.inserted_id


def find_user(email):
    return users.find_one({"email": email})
