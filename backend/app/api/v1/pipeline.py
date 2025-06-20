from fastapi import APIRouter, HTTPException
import app.services.agent_service as agent_service
from core.pipeline.factory import create_pipeline

router = APIRouter()

@router.post("/pipeline/run/{agent_id}")
def run_pipeline(agent_id: str):
    agent = agent_service.get_agent(agent_id)
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")
    pipeline = create_pipeline(agent.dict())
    # Here you would run the pipeline (async or sync as needed)
    return {"detail": "Pipeline created for agent", "stages": [str(stage) for stage in pipeline.stages]}
