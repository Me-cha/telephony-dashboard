"""
Agent Manager for Modular Pipecat Backend
"""
import asyncio
import logging
from typing import Dict, Any, Optional
from core.pipeline.factory import create_pipeline, validate_agent_config
from database.connection import get_database

logger = logging.getLogger(__name__)

class AgentManager:
    """
    Manages agent lifecycle, configuration, and pipeline creation
    """
    
    def __init__(self):
        self.active_agents: Dict[str, Any] = {}
        self.db = get_database()
    
    async def create_agent(self, agent_config: Dict[str, Any]) -> str:
        """
        Create a new agent from configuration
        
        Args:
            agent_config: Agent configuration dictionary
        
        Returns:
            Agent ID
        """
        try:
            # Validate configuration
            validate_agent_config(agent_config)
            
            agent_id = agent_config["agent_id"]
            
            # Store configuration in database
            await self.save_agent_config(agent_id, agent_config)
            
            # Create pipeline
            pipeline = create_pipeline(agent_config)
            
            # Store active agent
            self.active_agents[agent_id] = {
                "config": agent_config,
                "pipeline": pipeline,
                "status": "created"
            }
            
            logger.info(f"Agent {agent_id} created successfully")
            return agent_id
            
        except Exception as e:
            logger.error(f"Failed to create agent: {str(e)}")
            raise
    
    async def start_agent(self, agent_id: str) -> bool:
        """
        Start an agent pipeline
        
        Args:
            agent_id: Agent identifier
        
        Returns:
            True if started successfully
        """
        try:
            if agent_id not in self.active_agents:
                # Load from database
                await self.load_agent(agent_id)
            
            agent = self.active_agents[agent_id]
            pipeline = agent["pipeline"]
            
            # Start pipeline
            await pipeline.start()
            
            agent["status"] = "running"
            logger.info(f"Agent {agent_id} started successfully")
            return True
            
        except Exception as e:
            logger.error(f"Failed to start agent {agent_id}: {str(e)}")
            raise
    
    async def stop_agent(self, agent_id: str) -> bool:
        """
        Stop an agent pipeline
        
        Args:
            agent_id: Agent identifier
        
        Returns:
            True if stopped successfully
        """
        try:
            if agent_id not in self.active_agents:
                logger.warning(f"Agent {agent_id} not found in active agents")
                return False
            
            agent = self.active_agents[agent_id]
            pipeline = agent["pipeline"]
            
            # Stop pipeline
            await pipeline.stop()
            
            agent["status"] = "stopped"
            logger.info(f"Agent {agent_id} stopped successfully")
            return True
            
        except Exception as e:
            logger.error(f"Failed to stop agent {agent_id}: {str(e)}")
            raise
    
    async def delete_agent(self, agent_id: str) -> bool:
        """
        Delete an agent and its configuration
        
        Args:
            agent_id: Agent identifier
        
        Returns:
            True if deleted successfully
        """
        try:
            # Stop agent if running
            if agent_id in self.active_agents:
                await self.stop_agent(agent_id)
                del self.active_agents[agent_id]
            
            # Remove from database
            result = await self.db.agents.delete_one({"agent_id": agent_id})
            
            logger.info(f"Agent {agent_id} deleted successfully")
            return result.deleted_count > 0
            
        except Exception as e:
            logger.error(f"Failed to delete agent {agent_id}: {str(e)}")
            raise
    
    async def load_agent(self, agent_id: str) -> bool:
        """
        Load agent configuration from database and create pipeline
        
        Args:
            agent_id: Agent identifier
        
        Returns:
            True if loaded successfully
        """
        try:
            # Load from database
            agent_doc = await self.db.agents.find_one({"agent_id": agent_id})
            
            if not agent_doc:
                raise ValueError(f"Agent {agent_id} not found in database")
            
            agent_config = agent_doc["config"]
            
            # Validate and create pipeline
            validate_agent_config(agent_config)
            pipeline = create_pipeline(agent_config)
            
            # Store in active agents
            self.active_agents[agent_id] = {
                "config": agent_config,
                "pipeline": pipeline,
                "status": "loaded"
            }
            
            logger.info(f"Agent {agent_id} loaded successfully")
            return True
            
        except Exception as e:
            logger.error(f"Failed to load agent {agent_id}: {str(e)}")
            raise
    
    async def save_agent_config(self, agent_id: str, agent_config: Dict[str, Any]):
        """
        Save agent configuration to database
        
        Args:
            agent_id: Agent identifier
            agent_config: Agent configuration
        """
        try:
            await self.db.agents.update_one(
                {"agent_id": agent_id},
                {
                    "$set": {
                        "agent_id": agent_id,
                        "config": agent_config,
                        "updated_at": asyncio.get_event_loop().time()
                    }
                },
                upsert=True
            )
            
        except Exception as e:
            logger.error(f"Failed to save agent config for {agent_id}: {str(e)}")
            raise
    
    async def get_agent_config(self, agent_id: str) -> Optional[Dict[str, Any]]:
        """
        Get agent configuration
        
        Args:
            agent_id: Agent identifier
        
        Returns:
            Agent configuration or None if not found
        """
        try:
            if agent_id in self.active_agents:
                return self.active_agents[agent_id]["config"]
            
            agent_doc = await self.db.agents.find_one({"agent_id": agent_id})
            return agent_doc["config"] if agent_doc else None
            
        except Exception as e:
            logger.error(f"Failed to get agent config for {agent_id}: {str(e)}")
            return None
    
    async def list_agents(self) -> Dict[str, Any]:
        """
        List all agents with their status
        
        Returns:
            Dictionary of agent information
        """
        try:
            agents = {}
            
            # Add active agents
            for agent_id, agent_info in self.active_agents.items():
                agents[agent_id] = {
                    "status": agent_info["status"],
                    "config": agent_info["config"]
                }
            
            # Add database-only agents
            async for agent_doc in self.db.agents.find({}):
                agent_id = agent_doc["agent_id"]
                if agent_id not in agents:
                    agents[agent_id] = {
                        "status": "stored",
                        "config": agent_doc["config"]
                    }
            
            return agents
            
        except Exception as e:
            logger.error(f"Failed to list agents: {str(e)}")
            return {}
    
    async def update_agent_config(self, agent_id: str, new_config: Dict[str, Any]) -> bool:
        """
        Update agent configuration
        
        Args:
            agent_id: Agent identifier
            new_config: New configuration
        
        Returns:
            True if updated successfully
        """
        try:
            # Validate new configuration
            validate_agent_config(new_config)
            
            # Save to database
            await self.save_agent_config(agent_id, new_config)
            
            # If agent is active, recreate pipeline
            if agent_id in self.active_agents:
                was_running = self.active_agents[agent_id]["status"] == "running"
                
                if was_running:
                    await self.stop_agent(agent_id)
                
                # Recreate pipeline
                pipeline = create_pipeline(new_config)
                self.active_agents[agent_id] = {
                    "config": new_config,
                    "pipeline": pipeline,
                    "status": "updated"
                }
                
                if was_running:
                    await self.start_agent(agent_id)
            
            logger.info(f"Agent {agent_id} configuration updated successfully")
            return True
            
        except Exception as e:
            logger.error(f"Failed to update agent {agent_id}: {str(e)}")
            raise

# Global agent manager instance
agent_manager = AgentManager()
