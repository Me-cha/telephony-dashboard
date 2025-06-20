from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
from bson import ObjectId

class AgentConfigModel(BaseModel):
    id: Optional[str] = Field(default_factory=str, alias="_id")
    agent_id: str
    stt: Dict[str, Any]
    llm: Dict[str, Any]
    tts: Dict[str, Any]
    sts: Optional[Dict[str, Any]] = None
    transport: str
    pipeline_type: str
