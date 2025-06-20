"""
Speech-to-Text Service Registry using Pipecat
"""
import os
from typing import Dict, Any, Optional
from abc import ABC, abstractmethod

# Pipecat imports (using new import structure)
from pipecat.services.deepgram.stt import DeepgramSTTService
from pipecat.services.whisper.stt import WhisperSTTService
from pipecat.services.openai.stt import OpenAISTTService

class BaseSTTService(ABC):
    """Base class for STT services"""
    
    def __init__(self, **kwargs):
        self.config = kwargs
    
    @abstractmethod
    def get_service(self):
        """Return the actual pipecat service instance"""
        pass

class PipecatDeepgramSTTService(BaseSTTService):
    """Deepgram STT service wrapper"""
    
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        # Extract Deepgram-specific parameters
        api_key = kwargs.get('api_key', os.getenv('DEEPGRAM_API_KEY'))
        language = kwargs.get('language', 'en-US')
        model = kwargs.get('model', 'nova-2')
        
        self.service = DeepgramSTTService(
            api_key=api_key,
            language=language,
            model=model
        )
    
    def get_service(self):
        return self.service

class PipecatWhisperSTTService(BaseSTTService):
    """Local Whisper STT service wrapper"""
    
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        model = kwargs.get('model', 'base')
        
        self.service = WhisperSTTService(model=model)
    
    def get_service(self):
        return self.service

class PipecatOpenAISTTService(BaseSTTService):
    """OpenAI STT service wrapper"""
    
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        api_key = kwargs.get('api_key', os.getenv('OPENAI_API_KEY'))
        model = kwargs.get('model', 'whisper-1')
        
        self.service = OpenAISTTService(
            api_key=api_key,
            model=model
        )
    
    def get_service(self):
        return self.service

# Registry for STT providers
STT_SERVICES: Dict[str, type] = {
    "Deepgram": PipecatDeepgramSTTService,
    "Whisper": PipecatWhisperSTTService,
    "OpenAI": PipecatOpenAISTTService,
}
