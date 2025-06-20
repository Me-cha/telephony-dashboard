"""
Text-to-Speech Service Registry using Pipecat
"""
import os
from typing import Dict, Any, Optional
from abc import ABC, abstractmethod

# Pipecat imports (using new import structure)
from pipecat.services.cartesia.tts import CartesiaTTSService
from pipecat.services.elevenlabs.tts import ElevenLabsTTSService
from pipecat.services.openai.tts import OpenAITTSService

class BaseTTSService(ABC):
    """Base class for TTS services"""
    
    def __init__(self, **kwargs):
        self.config = kwargs
    
    @abstractmethod
    def get_service(self):
        """Return the actual pipecat service instance"""
        pass

class PipecatCartesiaTTSService(BaseTTSService):
    """Cartesia TTS service wrapper"""
    
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        api_key = kwargs.get('api_key', os.getenv('CARTESIA_API_KEY'))
        voice_id = kwargs.get('voice_id', '79a125e8-cd45-4c13-8a67-188112f4dd22')  # Default voice
        language = kwargs.get('language', 'en')
        model_id = kwargs.get('model_id', 'sonic-english')
        
        self.service = CartesiaTTSService(
            api_key=api_key,
            voice_id=voice_id,
            language=language,
            model_id=model_id
        )
    
    def get_service(self):
        return self.service

class PipecatElevenLabsTTSService(BaseTTSService):
    """ElevenLabs TTS service wrapper"""
    
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        api_key = kwargs.get('api_key', os.getenv('ELEVENLABS_API_KEY'))
        voice_id = kwargs.get('voice_id', 'EXAVITQu4vr4xnSDxMaL')  # Default voice (Bella)
        model = kwargs.get('model', 'eleven_turbo_v2_5')
        
        self.service = ElevenLabsTTSService(
            api_key=api_key,
            voice_id=voice_id,
            model=model
        )
    
    def get_service(self):
        return self.service

class PipecatOpenAITTSService(BaseTTSService):
    """OpenAI TTS service wrapper"""
    
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        api_key = kwargs.get('api_key', os.getenv('OPENAI_API_KEY'))
        voice = kwargs.get('voice', 'alloy')
        model = kwargs.get('model', 'tts-1')
        
        self.service = OpenAITTSService(
            api_key=api_key,
            voice=voice,
            model=model
        )
    
    def get_service(self):
        return self.service

# Registry for TTS providers (without Azure for now)
TTS_SERVICES: Dict[str, type] = {
    "Cartesia": PipecatCartesiaTTSService,
    "ElevenLabs": PipecatElevenLabsTTSService,
    "OpenAI": PipecatOpenAITTSService,
}
