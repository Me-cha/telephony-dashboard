"""
Pipeline Factory and Service Registry for Modular Voice Agent
"""
import os
from typing import Dict, Any, Optional
from core.services.stt_services import STT_SERVICES
from core.services.tts_services import TTS_SERVICES
from core.services.llm_services import LLM_SERVICES
from core.services.sts_services import STS_SERVICES
from pipecat.pipeline.pipeline import Pipeline
from core.pipeline.context_agg import context_agg

# Transport imports with fallbacks
DAILY_AVAILABLE = False
DailyTransport = None
DailyParams = None

# Don't import Daily by default as it requires extra dependencies
# try:
#     from pipecat.transports.services.daily import DailyTransport, DailyParams
#     DAILY_AVAILABLE = True
# except ImportError:
#     DAILY_AVAILABLE = False
#     DailyTransport = None
#     DailyParams = None

from pipecat.transports.network.websocket_server import WebsocketServerTransport

# VAD import
try:
    from pipecat.audio.vad.silero import SileroVADAnalyzer
    VAD_AVAILABLE = True
except ImportError:
    VAD_AVAILABLE = False
    SileroVADAnalyzer = None

def create_transport(transport_config: Dict[str, Any]):
    """
    Create transport based on configuration
    
    Args:
        transport_config: Transport configuration dict
    
    Returns:
        Configured transport instance
    """
    transport_type = transport_config.get("type", "websocket")
    
    if transport_type == "daily":
        if not DAILY_AVAILABLE:
            raise ImportError("Daily transport not available. Install with: pip install pipecat-ai[daily]")
        
        room_url = transport_config.get("room_url")
        token = transport_config.get("token")
        bot_name = transport_config.get("bot_name", "Pipecat Bot")
        
        params = DailyParams(
            audio_in_enabled=transport_config.get("audio_in_enabled", True),
            audio_out_enabled=transport_config.get("audio_out_enabled", True),
            vad_enabled=transport_config.get("vad_enabled", True),
            vad_analyzer=SileroVADAnalyzer() if VAD_AVAILABLE and transport_config.get("vad_enabled", True) else None,
            vad_audio_passthrough=transport_config.get("vad_audio_passthrough", True)
        )
        
        return DailyTransport(room_url, token, bot_name, params)
    
    elif transport_type == "websocket":
        host = transport_config.get("host", "0.0.0.0")
        port = transport_config.get("port", 8765)
        
        return WebsocketServerTransport(host=host, port=port)
    
    else:
        raise ValueError(f"Unsupported transport type: {transport_type}")

def create_pipeline(agent_config: Dict[str, Any]) -> Pipeline:
    """
    Create a modular pipeline based on agent configuration
    
    Args:
        agent_config: Agent configuration dictionary
    
    Returns:
        Configured Pipeline instance
    """
    # Create transport
    transport_config = agent_config.get("transport", {"type": "websocket"})
    transport = create_transport(transport_config)
    
    # Get pipeline type
    pipeline_type = agent_config.get("pipeline_type", "cascaded")
    
    # Initialize context aggregator
    context = context_agg.create_context()
    context_aggregator = context_agg.create_aggregator(context)
    
    if pipeline_type == "speech-to-speech" and agent_config.get("sts"):
        # Speech-to-speech pipeline
        sts_config = agent_config["sts"]
        sts_wrapper = STS_SERVICES[sts_config["provider"]](**sts_config.get("params", {}))
        sts_service = sts_wrapper.get_service()
        
        pipeline_stages = [
            transport.input(),
            context_aggregator.user(),
            sts_service,
            context_aggregator.assistant(),
            transport.output(),
        ]
    
    else:
        # Traditional cascaded pipeline (STT -> LLM -> TTS)
        stt_config = agent_config["stt"]
        llm_config = agent_config["llm"]
        tts_config = agent_config["tts"]
        
        # Create service instances
        stt_wrapper = STT_SERVICES[stt_config["provider"]](**stt_config.get("params", {}))
        stt_service = stt_wrapper.get_service()
        
        llm_wrapper = LLM_SERVICES[llm_config["provider"]](**llm_config.get("params", {}))
        llm_service = llm_wrapper.get_service()
        
        tts_wrapper = TTS_SERVICES[tts_config["provider"]](**tts_config.get("params", {}))
        tts_service = tts_wrapper.get_service()
        
        pipeline_stages = [
            transport.input(),
            stt_service,
            context_aggregator.user(),
            llm_service,
            tts_service,
            transport.output(),
            context_aggregator.assistant(),
        ]
    
    return Pipeline(pipeline_stages)

def validate_agent_config(agent_config: Dict[str, Any]) -> bool:
    """
    Validate agent configuration
    
    Args:
        agent_config: Agent configuration to validate
    
    Returns:
        True if valid, raises ValueError if invalid
    """
    required_fields = ["agent_id"]
    
    for field in required_fields:
        if field not in agent_config:
            raise ValueError(f"Missing required field: {field}")
    
    pipeline_type = agent_config.get("pipeline_type", "cascaded")
    
    if pipeline_type == "speech-to-speech":
        if "sts" not in agent_config:
            raise ValueError("STS configuration required for speech-to-speech pipeline")
        
        sts_provider = agent_config["sts"].get("provider")
        if sts_provider not in STS_SERVICES:
            raise ValueError(f"Unsupported STS provider: {sts_provider}")
    
    else:
        # Cascaded pipeline validation
        required_services = ["stt", "llm", "tts"]
        for service in required_services:
            if service not in agent_config:
                raise ValueError(f"Missing required service configuration: {service}")
            
            provider = agent_config[service].get("provider")
            service_registry = {
                "stt": STT_SERVICES,
                "llm": LLM_SERVICES,
                "tts": TTS_SERVICES
            }[service]
            
            if provider not in service_registry:
                raise ValueError(f"Unsupported {service.upper()} provider: {provider}")
    
    return True
