# Modular Pipecat Backend

A modular, configuration-driven voice agent backend built with Pipecat and FastAPI.

## Features

- **Modular Architecture**: Support for multiple STT, TTS, LLM, and STS providers
- **Configuration-Driven**: Create agents via JSON configuration
- **Database-Backed**: Store and manage agent configurations in MongoDB
- **Pipeline Flexibility**: Support both traditional cascaded (STT→LLM→TTS) and speech-to-speech flows
- **Runtime Management**: Start, stop, update agents at runtime
- **API-First**: RESTful API for all operations
- **Multi-Transport**: Support for WebSocket and Daily.co transports

## Supported Services

### Speech-to-Text (STT)

- Deepgram
- Whisper (local)
- OpenAI

### Text-to-Speech (TTS)

- Cartesia
- ElevenLabs
- OpenAI
- Azure

### Large Language Models (LLM)

- OpenAI
- Anthropic
- Google

### Speech-to-Speech (STS)

- OpenAI Realtime API

### Transports

- WebSocket Server
- Daily.co

## Installation

1. Install dependencies:

```bash
cd backend
pip install -r requirements.txt
```

2. Set up environment variables:

```bash
export OPENAI_API_KEY="your_openai_key"
export DEEPGRAM_API_KEY="your_deepgram_key"
export CARTESIA_API_KEY="your_cartesia_key"
export ELEVENLABS_API_KEY="your_elevenlabs_key"
export ANTHROPIC_API_KEY="your_anthropic_key"
export GOOGLE_API_KEY="your_google_key"
export AZURE_SPEECH_API_KEY="your_azure_key"
export AZURE_SPEECH_REGION="your_azure_region"

# MongoDB connection
export MONGODB_URL="mongodb://localhost:27017"
export DATABASE_NAME="telephony_dashboard"
```

3. Start the server:

```bash
uvicorn app.main:app --reload
```

## Usage

### Creating an Agent

#### Traditional Cascaded Pipeline (STT → LLM → TTS)

```json
{
  "agent_id": "support_bot_1",
  "pipeline_type": "cascaded",
  "stt": {
    "provider": "Deepgram",
    "params": {
      "language": "en-US",
      "model": "nova-2"
    }
  },
  "llm": {
    "provider": "OpenAI",
    "params": {
      "model": "gpt-4o"
    }
  },
  "tts": {
    "provider": "Cartesia",
    "params": {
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
```

#### Speech-to-Speech Pipeline

```json
{
  "agent_id": "realtime_bot_1",
  "pipeline_type": "speech-to-speech",
  "sts": {
    "provider": "OpenAIRealtime",
    "params": {
      "model": "gpt-4o-realtime-preview",
      "voice": "alloy"
    }
  },
  "transport": {
    "type": "websocket",
    "host": "0.0.0.0",
    "port": 8766
  }
}
```

### API Endpoints

#### Create Agent

```bash
curl -X POST "http://localhost:8000/api/v1/agents/" \
  -H "Content-Type: application/json" \
  -d @agent_config.json
```

#### List Agents

```bash
curl "http://localhost:8000/api/v1/agents/"
```

#### Start Agent

```bash
curl -X POST "http://localhost:8000/api/v1/agents/support_bot_1/start"
```

#### Stop Agent

```bash
curl -X POST "http://localhost:8000/api/v1/agents/support_bot_1/stop"
```

#### Update Agent

```bash
curl -X PUT "http://localhost:8000/api/v1/agents/support_bot_1" \
  -H "Content-Type: application/json" \
  -d '{
    "llm": {
      "provider": "OpenAI",
      "params": {
        "model": "gpt-4o-mini"
      }
    }
  }'
```

#### Delete Agent

```bash
curl -X DELETE "http://localhost:8000/api/v1/agents/support_bot_1"
```

#### Get Available Providers

```bash
curl "http://localhost:8000/api/v1/agents/providers/available"
```

#### Get Configuration Templates

```bash
curl "http://localhost:8000/api/v1/agents/config/template"
```

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend UI   │────│   FastAPI API    │────│   Agent Manager │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                                         │
                       ┌──────────────────┐    ┌─────────────────┐
                       │     MongoDB      │────│ Pipeline Factory │
                       └──────────────────┘    └─────────────────┘
                                                         │
                       ┌─────────────────────────────────┼─────────────────────────────────┐
                       │                                 │                                 │
              ┌─────────▼─────────┐              ┌───────▼───────┐              ┌─────────▼─────────┐
              │   STT Services    │              │  LLM Services │              │   TTS Services    │
              │  - Deepgram       │              │  - OpenAI     │              │  - Cartesia       │
              │  - Whisper        │              │  - Anthropic  │              │  - ElevenLabs     │
              │  - OpenAI         │              │  - Google     │              │  - OpenAI         │
              └───────────────────┘              └───────────────┘              └───────────────────┘
                                                         │
                       ┌─────────────────────────────────┼─────────────────────────────────┐
                       │                                 │                                 │
              ┌─────────▼─────────┐              ┌───────▼───────┐              ┌─────────▼─────────┐
              │   STS Services    │              │   Transports  │              │ Context Manager   │
              │  - OpenAI Realtime│              │  - WebSocket  │              │  - Aggregators    │
              └───────────────────┘              │  - Daily.co   │              │  - Memory         │
                                                 └───────────────┘              └───────────────────┘
```

## Service Registry Pattern

The system uses a service registry pattern where each service type (STT, TTS, LLM, STS) has:

1. **Base Class**: Abstract interface defining common methods
2. **Service Wrappers**: Concrete implementations wrapping Pipecat services
3. **Registry Dictionary**: Maps provider names to service classes
4. **Factory Function**: Creates service instances from configuration

## Adding New Providers

To add a new STT provider:

1. Import the Pipecat service:

```python
from pipecat.services.new_provider.stt import NewProviderSTTService
```

2. Create a wrapper class:

```python
class PipecatNewProviderSTTService(BaseSTTService):
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.service = NewProviderSTTService(**kwargs)

    def get_service(self):
        return self.service
```

3. Register in the services dictionary:

```python
STT_SERVICES["NewProvider"] = PipecatNewProviderSTTService
```

## Configuration Schema

### Agent Configuration

- `agent_id`: Unique identifier for the agent
- `pipeline_type`: "cascaded" or "speech-to-speech"
- `stt`: Speech-to-text configuration (required for cascaded)
- `llm`: Language model configuration (required for cascaded)
- `tts`: Text-to-speech configuration (required for cascaded)
- `sts`: Speech-to-speech configuration (required for STS pipeline)
- `transport`: Transport configuration

### Service Configuration

Each service has:

- `provider`: Service provider name
- `params`: Provider-specific parameters

## Error Handling

The system includes comprehensive error handling:

- Configuration validation
- Service initialization errors
- Runtime pipeline errors
- Database connection issues
- API error responses with proper HTTP status codes

## Monitoring and Logging

- Structured logging with different levels
- Agent lifecycle tracking
- Pipeline status monitoring
- Performance metrics (when enabled)

## Development

### Running Tests

```bash
pytest tests/
```

### Code Structure

```
backend/
├── app/                    # FastAPI application
│   ├── api/v1/            # API endpoints
│   └── main.py            # Application entry point
├── core/                  # Core business logic
│   ├── services/          # Service registries
│   ├── pipeline/          # Pipeline management
│   └── agent_manager.py   # Agent lifecycle management
├── database/              # Database connection
├── tests/                 # Test files
└── requirements.txt       # Dependencies
```

### Contributing

1. Follow the service registry pattern for new providers
2. Add proper error handling and logging
3. Write tests for new functionality
4. Update configuration templates
5. Document new features in this README

## Troubleshooting

### Common Issues

1. **Import Errors**: Ensure Python 3.10+ and all dependencies installed
2. **Service Authentication**: Check API keys are set correctly
3. **Pipeline Startup**: Verify service configurations are valid
4. **Database Connection**: Ensure MongoDB is running and accessible

### Logs

Check logs for detailed error messages:

```bash
tail -f logs/app.log
```

## License

This project is part of the Cliniq Telephony Dashboard system.
