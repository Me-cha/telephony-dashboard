
import motor.motor_asyncio
import os

MONGO_URI = os.getenv("MONGO_URL", "mongodb://localhost:27017")
DB_NAME = os.getenv("MONGO_DB", "telephony_dashboard")

client = motor.motor_asyncio.AsyncIOMotorClient(MONGO_URI)
db = client[DB_NAME]

def get_database():
    return db

def get_agent_collection():
    return db["agents"]
