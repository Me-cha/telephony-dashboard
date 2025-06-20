from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import agent, pipeline, customer, agents

app = FastAPI(
    title="Modular Voice Agent API", 
    description="Pipecat-based modular voice agent backend",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(agents.router)  # New modular pipecat agents
app.include_router(agent.router, prefix="/api/v1")  # Legacy agent endpoints
app.include_router(pipeline.router, prefix="/api/v1")
app.include_router(customer.router, prefix="/api/v1")

@app.get("/")
def root():
    return {
        "message": "Modular Voice Agent API is running",
        "version": "1.0.0",
        "features": [
            "Modular Pipecat Integration",
            "Multi-provider Support",
            "Speech-to-Speech Pipelines", 
            "Configuration-driven Agents",
            "Runtime Agent Management"
        ]
    }

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "modular-voice-agent-api"}
