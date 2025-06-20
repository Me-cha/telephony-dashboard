"""
Pipeline implementation using Pipecat framework
"""
from typing import List, Any
from pipecat.pipeline import Pipeline as PipecatPipeline

class Pipeline:
    """
    Wrapper around Pipecat Pipeline with additional functionality
    """
    
    def __init__(self, stages: List[Any]):
        """
        Initialize pipeline with a list of stages (processors)
        
        Args:
            stages: List of pipecat processors that form the pipeline
        """
        self.stages = stages
        self._pipecat_pipeline = PipecatPipeline(stages)
    
    def get_pipecat_pipeline(self):
        """Return the underlying Pipecat pipeline"""
        return self._pipecat_pipeline
    
    async def start(self):
        """Start the pipeline"""
        await self._pipecat_pipeline.start()
    
    async def stop(self):
        """Stop the pipeline"""
        await self._pipecat_pipeline.stop()
    
    def __len__(self):
        return len(self.stages)
    
    def __getitem__(self, index):
        return self.stages[index]
