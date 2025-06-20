from app.models.agent import AgentConfigModel
from app.schemas.agent import AgentConfig, AgentConfigIn
from database.connection import get_agent_collection
from bson import ObjectId
from app.utils.validate_agent_config import validate_agent_config

def create_agent(agent: AgentConfigIn):
    doc = agent.dict()
    validate_agent_config(doc)
    result = get_agent_collection().insert_one(doc)
    return AgentConfig(**{**doc, "_id": str(result.inserted_id)})

def get_agent(agent_id: str):
    doc = get_agent_collection().find_one({"agent_id": agent_id})
    if doc:
        return AgentConfig(**doc)
    return None

def update_agent(agent_id: str, agent: AgentConfigIn):
    doc = agent.dict()
    validate_agent_config(doc)
    get_agent_collection().update_one({"agent_id": agent_id}, {"$set": doc})
    return get_agent(agent_id)

def delete_agent(agent_id: str):
    get_agent_collection().delete_one({"agent_id": agent_id})
