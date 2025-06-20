from pydantic import BaseModel, Field
from typing import Optional, List
from bson import ObjectId

class CustomerModel(BaseModel):
    id: Optional[str] = Field(alias="_id")
    name: str
    phone: str
    email: Optional[str] = None
    assigned_agent_id: Optional[str] = None
    status: Optional[str] = "active"
    notes: Optional[str] = None

    class Config:
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}
        json_schema_extra = {
            "example": {
                "name": "John Doe",
                "phone": "+1234567890",
                "email": "john@example.com",
                "assigned_agent_id": "agentid123",
                "status": "active",
                "notes": "VIP customer"
            }
        }
