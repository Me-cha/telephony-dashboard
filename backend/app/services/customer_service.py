from app.models.customer import CustomerModel
from app.schemas.customer import CustomerCreate, CustomerUpdate
from database.connection import get_database
from bson import ObjectId

CUSTOMER_COLLECTION = "customers"

def get_customer_collection():
    db = get_database()
    return db[CUSTOMER_COLLECTION]

def create_customer(customer: CustomerCreate):
    collection = get_customer_collection()
    result = collection.insert_one(customer.dict())
    return str(result.inserted_id)

def get_customer_by_id(customer_id: str):
    collection = get_customer_collection()
    customer = collection.find_one({"_id": ObjectId(customer_id)})
    if customer:
        return CustomerModel(**customer)
    return None

def list_customers():
    collection = get_customer_collection()
    return [CustomerModel(**c) for c in collection.find()]

def update_customer(customer_id: str, update: CustomerUpdate):
    collection = get_customer_collection()
    result = collection.update_one({"_id": ObjectId(customer_id)}, {"$set": update.dict(exclude_unset=True)})
    return result.modified_count > 0

def delete_customer(customer_id: str):
    collection = get_customer_collection()
    result = collection.delete_one({"_id": ObjectId(customer_id)})
    return result.deleted_count > 0
