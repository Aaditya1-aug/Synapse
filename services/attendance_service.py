from models.attendance_model import create_attendance

def mark_attendance_on_login(user_id):
    create_attendance(user_id)
