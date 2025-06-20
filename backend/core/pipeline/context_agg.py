"""
Context Aggregation for Pipeline
"""
from pipecat.processors.aggregators.openai_llm_context import OpenAILLMContext
from pipecat.processors.aggregators.gated_openai_llm_context import GatedOpenAILLMContextAggregator

# Try to import generic LLM context if available
try:
    from pipecat.processors.aggregators.llm_context import LLMContext, LLMContextAggregator
    GENERIC_LLM_AVAILABLE = True
except ImportError:
    GENERIC_LLM_AVAILABLE = False
    LLMContext = None
    LLMContextAggregator = None

class ContextAggregator:
    """
    Context aggregator that manages conversation context for LLM services
    """
    
    def __init__(self, context_type="openai"):
        """
        Initialize context aggregator
        
        Args:
            context_type: Type of context aggregator ("openai" or "generic")
        """
        self.context_type = context_type
        self._context = None
        self._aggregator = None
    
    def create_context(self, messages=None, tools=None):
        """Create conversation context"""
        if self.context_type == "openai":
            self._context = OpenAILLMContext(messages or [], tools=tools)
        else:
            if not GENERIC_LLM_AVAILABLE:
                raise ImportError("Generic LLM context not available")
            self._context = LLMContext(messages or [])
        return self._context
    
    def create_aggregator(self, context=None):
        """Create context aggregator"""
        ctx = context or self._context
        if self.context_type == "openai":
            self._aggregator = GatedOpenAILLMContextAggregator(ctx)
        else:
            if not GENERIC_LLM_AVAILABLE:
                raise ImportError("Generic LLM context aggregator not available")
            self._aggregator = LLMContextAggregator(ctx)
        return self._aggregator
    
    def user(self):
        """Get user context aggregator"""
        if not self._aggregator:
            self.create_aggregator()
        return self._aggregator.user()
    
    def assistant(self):
        """Get assistant context aggregator"""
        if not self._aggregator:
            self.create_aggregator()
        return self._aggregator.assistant()

# Global context aggregator instance
context_agg = ContextAggregator()
