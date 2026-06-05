from datetime import datetime
from database.mongo import db

attendance_collection = db.attendance

def create_attendance(user_id):
    now = datetime.now()

    attendance_collection.insert_one({
        "user_id": user_id,
        "date": now.strftime("%Y-%m-%d"),
        "time": now.strftime("%H:%M:%S"),
        "status": "Present"
    })

def get_attendance_by_user(user_id):
    records = list(
        attendance_collection.find(
            {"user_id": user_id},
            {"_id": 0}
        )
    )

    return {
        "total_days": len(records),
        "records": records
    }
