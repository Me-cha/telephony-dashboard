from fastapi import APIRouter, HTTPException
from app.schemas.agent import AgentConfig, AgentConfigIn
import app.services.agent_service as agent_service

router = APIRouter()

@router.post("/agents", response_model=AgentConfig)
def create_agent(agent: AgentConfigIn):
    return agent_service.create_agent(agent)

@router.get("/agents/{agent_id}", response_model=AgentConfig)
def get_agent(agent_id: str):
    agent = agent_service.get_agent(agent_id)
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")
    return agent

@router.put("/agents/{agent_id}", response_model=AgentConfig)
def update_agent(agent_id: str, agent: AgentConfigIn):
    return agent_service.update_agent(agent_id, agent)

@router.delete("/agents/{agent_id}")
def delete_agent(agent_id: str):
    agent_service.delete_agent(agent_id)
    return {"detail": "Agent deleted"}
