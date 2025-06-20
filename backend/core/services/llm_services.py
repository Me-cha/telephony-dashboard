"""
Large Language Model Service Registry using Pipecat
"""
import os
from typing import Dict, Any, Optional
from abc import ABC, abstractmethod

# Pipecat imports (using new import structure)
from pipecat.services.openai.llm import OpenAILLMService

# Optional imports with fallbacks
try:
    from pipecat.services.anthropic.llm import AnthropicLLMService
    ANTHROPIC_AVAILABLE = True
except ImportError:
    ANTHROPIC_AVAILABLE = False
    AnthropicLLMService = None

try:
    from pipecat.services.google.llm import GoogleLLMService
    GOOGLE_AVAILABLE = True
except ImportError:
    GOOGLE_AVAILABLE = False
    GoogleLLMService = None

class BaseLLMService(ABC):
    """Base class for LLM services"""
    
    def __init__(self, **kwargs):
        self.config = kwargs
    
    @abstractmethod
    def get_service(self):
        """Return the actual pipecat service instance"""
        pass

class PipecatOpenAILLMService(BaseLLMService):
    """OpenAI LLM service wrapper"""
    
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        api_key = kwargs.get('api_key', os.getenv('OPENAI_API_KEY'))
        model = kwargs.get('model', 'gpt-4o')
        
        self.service = OpenAILLMService(
            api_key=api_key,
            model=model
        )
    
    def get_service(self):
        return self.service

class PipecatAnthropicLLMService(BaseLLMService):
    """Anthropic LLM service wrapper"""
    
    def __init__(self, **kwargs):
        if not ANTHROPIC_AVAILABLE:
            raise ImportError("Anthropic service not available. Install with: pip install pipecat-ai[anthropic]")
        
        super().__init__(**kwargs)
        api_key = kwargs.get('api_key', os.getenv('ANTHROPIC_API_KEY'))
        model = kwargs.get('model', 'claude-3-5-sonnet-20241022')
        
        self.service = AnthropicLLMService(
            api_key=api_key,
            model=model
        )
    
    def get_service(self):
        return self.service

class PipecatGoogleLLMService(BaseLLMService):
    """Google LLM service wrapper"""
    
    def __init__(self, **kwargs):
        if not GOOGLE_AVAILABLE:
            raise ImportError("Google service not available. Install with: pip install pipecat-ai[google]")
        
        super().__init__(**kwargs)
        api_key = kwargs.get('api_key', os.getenv('GOOGLE_API_KEY'))
        model = kwargs.get('model', 'gemini-1.5-flash')
        
        self.service = GoogleLLMService(
            api_key=api_key,
            model=model
        )
    
    def get_service(self):
        return self.service

# Registry for LLM providers
LLM_SERVICES: Dict[str, type] = {
    "OpenAI": PipecatOpenAILLMService,
}

# Add optional services if available
if ANTHROPIC_AVAILABLE:
    LLM_SERVICES["Anthropic"] = PipecatAnthropicLLMService

if GOOGLE_AVAILABLE:
    LLM_SERVICES["Google"] = PipecatGoogleLLMService
