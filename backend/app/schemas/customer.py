from pydantic import BaseModel, Field
from typing import Optional

class CustomerCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    notes: Optional[str] = None

class CustomerUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    assigned_agent_id: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None
