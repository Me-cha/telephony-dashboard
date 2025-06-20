"""
Speech-to-Speech Service Registry using Pipecat
"""
import os
from typing import Dict, Any, Optional
from abc import ABC, abstractmethod

# Try to import available STS services
try:
    from pipecat.services.openai_realtime_beta.openai import OpenAIRealtimeBetaLLMService
    OPENAI_REALTIME_AVAILABLE = True
except ImportError:
    OPENAI_REALTIME_AVAILABLE = False
    OpenAIRealtimeBetaLLMService = None

# Note: Ultravox requires transformers package, so we'll skip it for now
ULTRAVOX_AVAILABLE = False

class BaseSTSService(ABC):
    """Base class for STS services"""
    
    def __init__(self, **kwargs):
        self.config = kwargs
    
    @abstractmethod
    def get_service(self):
        """Return the actual pipecat service instance"""
        pass

class PipecatOpenAIRealtimeService(BaseSTSService):
    """OpenAI Realtime API service wrapper for speech-to-speech"""
    
    def __init__(self, **kwargs):
        if not OPENAI_REALTIME_AVAILABLE:
            raise ImportError("OpenAI Realtime service not available. Check pipecat installation.")
        
        super().__init__(**kwargs)
        api_key = kwargs.get('api_key', os.getenv('OPENAI_API_KEY'))
        model = kwargs.get('model', 'gpt-4o-realtime-preview')
        voice = kwargs.get('voice', 'alloy')
        
        self.service = OpenAIRealtimeBetaLLMService(
            api_key=api_key,
            model=model,
            voice=voice
        )
    
    def get_service(self):
        return self.service

# Registry for STS providers
STS_SERVICES: Dict[str, type] = {}

# Add available STS services
if OPENAI_REALTIME_AVAILABLE:
    STS_SERVICES["OpenAIRealtime"] = PipecatOpenAIRealtimeService

def get_available_sts_providers() -> list:
    """Get list of available STS provider names"""
    return list(STS_SERVICES.keys())

def create_sts_service(provider: str, **kwargs) -> BaseSTSService:
    """Create an STS service instance"""
    if provider not in STS_SERVICES:
        raise ValueError(f"Unknown STS provider: {provider}. Available: {get_available_sts_providers()}")
    
    service_class = STS_SERVICES[provider]
    return service_class(**kwargs)
