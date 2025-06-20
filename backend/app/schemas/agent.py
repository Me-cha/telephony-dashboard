from pydantic import BaseModel, Field
from typing import Optional, Dict, Any

class AgentConfigIn(BaseModel):
    agent_id: str
    stt: Dict[str, Any]
    llm: Dict[str, Any]
    tts: Dict[str, Any]
    sts: Optional[Dict[str, Any]] = None
    transport: str
    pipeline_type: str

class AgentConfig(AgentConfigIn):
    id: str = Field(..., alias="_id")
