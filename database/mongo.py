from pymongo import MongoClient
from config import MONGO_URI, DB_NAME

client = MongoClient("mongodb://localhost:27017/")
db = client[DB_NAME]

users_collection = db["users"]
attendance_collection = db["attendance"]
