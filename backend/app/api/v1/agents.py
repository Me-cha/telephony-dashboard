"""
Agent API endpoints for managing voice agents
"""
from fastapi import APIRouter, HTTPException, status
from typing import Dict, Any, List
from pydantic import BaseModel
from core.agent_manager import agent_manager
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/agents", tags=["agents"])

class AgentConfigRequest(BaseModel):
    """Request model for agent configuration"""
    agent_id: str
    stt: Dict[str, Any]
    llm: Dict[str, Any]
    tts: Dict[str, Any]
    sts: Dict[str, Any] = None
    transport: Dict[str, Any] = {"type": "websocket"}
    pipeline_type: str = "cascaded"

class AgentConfigUpdate(BaseModel):
    """Request model for updating agent configuration"""
    stt: Dict[str, Any] = None
    llm: Dict[str, Any] = None
    tts: Dict[str, Any] = None
    sts: Dict[str, Any] = None
    transport: Dict[str, Any] = None
    pipeline_type: str = None

class AgentResponse(BaseModel):
    """Response model for agent operations"""
    success: bool
    message: str
    agent_id: str = None
    data: Dict[str, Any] = None

@router.post("/", response_model=AgentResponse)
async def create_agent(config: AgentConfigRequest):
    """
    Create a new voice agent
    """
    try:
        agent_config = config.dict()
        agent_id = await agent_manager.create_agent(agent_config)
        
        return AgentResponse(
            success=True,
            message=f"Agent {agent_id} created successfully",
            agent_id=agent_id
        )
        
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        logger.error(f"Failed to create agent: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )

@router.get("/", response_model=AgentResponse)
async def list_agents():
    """
    List all voice agents
    """
    try:
        agents = await agent_manager.list_agents()
        
        return AgentResponse(
            success=True,
            message="Agents retrieved successfully",
            data={"agents": agents}
        )
        
    except Exception as e:
        logger.error(f"Failed to list agents: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )

@router.get("/{agent_id}", response_model=AgentResponse)
async def get_agent(agent_id: str):
    """
    Get specific agent configuration
    """
    try:
        config = await agent_manager.get_agent_config(agent_id)
        
        if not config:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Agent {agent_id} not found"
            )
        
        return AgentResponse(
            success=True,
            message=f"Agent {agent_id} retrieved successfully",
            agent_id=agent_id,
            data={"config": config}
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to get agent {agent_id}: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )

@router.put("/{agent_id}", response_model=AgentResponse)
async def update_agent(agent_id: str, update: AgentConfigUpdate):
    """
    Update agent configuration
    """
    try:
        # Get current config
        current_config = await agent_manager.get_agent_config(agent_id)
        
        if not current_config:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Agent {agent_id} not found"
            )
        
        # Merge updates
        new_config = current_config.copy()
        update_dict = update.dict(exclude_unset=True)
        
        for key, value in update_dict.items():
            if value is not None:
                new_config[key] = value
        
        # Update agent
        await agent_manager.update_agent_config(agent_id, new_config)
        
        return AgentResponse(
            success=True,
            message=f"Agent {agent_id} updated successfully",
            agent_id=agent_id
        )
        
    except HTTPException:
        raise
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )
    except Exception as e:
        logger.error(f"Failed to update agent {agent_id}: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )

@router.post("/{agent_id}/start", response_model=AgentResponse)
async def start_agent(agent_id: str):
    """
    Start a voice agent
    """
    try:
        success = await agent_manager.start_agent(agent_id)
        
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Agent {agent_id} not found"
            )
        
        return AgentResponse(
            success=True,
            message=f"Agent {agent_id} started successfully",
            agent_id=agent_id
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to start agent {agent_id}: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )

@router.post("/{agent_id}/stop", response_model=AgentResponse)
async def stop_agent(agent_id: str):
    """
    Stop a voice agent
    """
    try:
        success = await agent_manager.stop_agent(agent_id)
        
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Agent {agent_id} not found"
            )
        
        return AgentResponse(
            success=True,
            message=f"Agent {agent_id} stopped successfully",
            agent_id=agent_id
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to stop agent {agent_id}: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )

@router.delete("/{agent_id}", response_model=AgentResponse)
async def delete_agent(agent_id: str):
    """
    Delete a voice agent
    """
    try:
        success = await agent_manager.delete_agent(agent_id)
        
        if not success:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Agent {agent_id} not found"
            )
        
        return AgentResponse(
            success=True,
            message=f"Agent {agent_id} deleted successfully",
            agent_id=agent_id
        )
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Failed to delete agent {agent_id}: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )

@router.get("/providers/available", response_model=AgentResponse)
async def get_available_providers():
    """
    Get list of available service providers
    """
    try:
        from core.services.stt_services import STT_SERVICES
        from core.services.tts_services import TTS_SERVICES
        from core.services.llm_services import LLM_SERVICES
        from core.services.sts_services import STS_SERVICES
        
        providers = {
            "stt": list(STT_SERVICES.keys()),
            "tts": list(TTS_SERVICES.keys()),
            "llm": list(LLM_SERVICES.keys()),
            "sts": list(STS_SERVICES.keys()),
            "transport": ["websocket", "daily"]
        }
        
        return AgentResponse(
            success=True,
            message="Available providers retrieved successfully",
            data={"providers": providers}
        )
        
    except Exception as e:
        logger.error(f"Failed to get available providers: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )

@router.get("/config/template", response_model=AgentResponse)
async def get_config_template():
    """
    Get agent configuration template
    """
    try:
        template = {
            "agent_id": "example_agent",
            "pipeline_type": "cascaded",  # or "speech-to-speech"
            "stt": {
                "provider": "Deepgram",
                "params": {
                    "api_key": "${DEEPGRAM_API_KEY}",
                    "language": "en-US",
                    "model": "nova-2"
                }
            },
            "llm": {
                "provider": "OpenAI",
                "params": {
                    "api_key": "${OPENAI_API_KEY}",
                    "model": "gpt-4o"
                }
            },
            "tts": {
                "provider": "Cartesia",
                "params": {
                    "api_key": "${CARTESIA_API_KEY}",
                    "voice_id": "79a125e8-cd45-4c13-8a67-188112f4dd22",
                    "language": "en"
                }
            },
            "transport": {
                "type": "websocket",
                "host": "0.0.0.0",
                "port": 8765
            }
        }
        
        sts_template = {
            "agent_id": "example_sts_agent",
            "pipeline_type": "speech-to-speech",
            "sts": {
                "provider": "OpenAIRealtime",
                "params": {
                    "api_key": "${OPENAI_API_KEY}",
                    "model": "gpt-4o-realtime-preview",
                    "voice": "alloy"
                }
            },
            "transport": {
                "type": "websocket",
                "host": "0.0.0.0",
                "port": 8765
            }
        }
        
        return AgentResponse(
            success=True,
            message="Configuration templates retrieved successfully",
            data={
                "cascaded_template": template,
                "speech_to_speech_template": sts_template
            }
        )
        
    except Exception as e:
        logger.error(f"Failed to get config template: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )
