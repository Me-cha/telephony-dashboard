# Modular Pipeline Architecture Guide for PipeCat & Plivo

**Author:** AI Pipeline Expert  
**Date:** June 18, 2025

---

## Table of Contents

1. [Introduction](#introduction)
2. [Current State & Motivation](#current-state--motivation)
3. [Modular Pipeline Principles](#modular-pipeline-principles)
4. [Service Registry & Factory Pattern](#service-registry--factory-pattern)
5. [Configuration Schema Design](#configuration-schema-design)
6. [Database-Driven Agent Management](#database-driven-agent-management)
7. [Speech-to-Speech (STS) Pipeline](#speech-to-speech-sts-pipeline)
8. [Implementation Guide](#implementation-guide)
9. [Runtime Flexibility & Hot-Swapping](#runtime-flexibility--hot-swapping)
10. [Best Practices & Gotchas](#best-practices--gotchas)
11. [References](#references)

---

## Introduction

This guide details how to design, implement, and operate a modular, pluggable voice agent pipeline using PipeCat and Plivo. It covers:

- Dynamic, config-driven pipeline assembly
- Multi-provider support (STT, TTS, LLM, STS)
- Database-backed agent configuration
- UI-driven agent creation
- Runtime flexibility and hot-swapping
- Speech-to-speech (STS) flows (e.g., OpenAI Realtime API)

---

## Current State & Motivation

Your current system uses hard-coded pipelines for each client/agent, leading to code duplication, slow onboarding, and limited flexibility. The goal is to:

- Enable rapid, no-code agent creation
- Support arbitrary combinations of providers
- Allow runtime updates and future extensibility

---

## Modular Pipeline Principles

- **Abstraction:** All providers (STT, TTS, LLM, STS) must implement a common interface.
- **Composability:** Pipelines are built from interchangeable, pluggable components.
- **Configuration-Driven:** Agent definitions are stored in a database (e.g., MongoDB) and loaded at runtime.
- **Factory Pattern:** A central factory assembles the pipeline from config.
- **UI-Driven:** Agents can be created/modified via a dashboard.

---

## Service Registry & Factory Pattern

Maintain a registry mapping provider names to service classes:

```python
STT_SERVICES = {
    "AssemblyAI": AssemblyAISTTService,
    "Deepgram": DeepgramSTTService,
    # ...
}
TTS_SERVICES = {
    "ElevenLabs": ElevenLabsTTSService,
    "Cartesia": CartesiaTTSService,
    # ...
}
LLM_SERVICES = {
    "OpenAI": OpenAILLMService,
    "Anthropic": AnthropicLLMService,
    # ...
}
STS_SERVICES = {
    "OpenAIRealtime": OpenAIRealtimeSpeechService,
    # ...
}
```

The factory function instantiates the pipeline based on config:

```python
def create_pipeline(agent_config):
    stt = STT_SERVICES[agent_config["stt"]["provider"]](**agent_config["stt"].get("params", {}))
    llm = LLM_SERVICES[agent_config["llm"]["provider"]](**agent_config["llm"].get("params", {}))
    tts = TTS_SERVICES[agent_config["tts"]["provider"]](**agent_config["tts"].get("params", {}))
    # Optionally, STS (speech-to-speech)
    if agent_config.get("sts"):
        sts = STS_SERVICES[agent_config["sts"]["provider"]](**agent_config["sts"].get("params", {}))
    transport = make_transport(agent_config["transport"])
    # Compose pipeline
    if agent_config.get("sts"):
        pipeline = Pipeline([
            transport.input(),
            context_agg.user(),
            sts,  # Speech-to-speech model
            context_agg.assistant(),
            transport.output(),
        ])
    else:
        pipeline = Pipeline([
            transport.input(),
            stt,
            context_agg.user(),
            llm,
            tts,
            transport.output(),
            context_agg.assistant(),
        ])
    return pipeline
```

---

## Configuration Schema Design

A flexible, hybrid schema is recommended:

```json
{
  "agent_id": "support_bot_1",
  "stt": {
    "provider": "Deepgram",
    "params": { "language": "en-US", "model": "nova-2" }
  },
  "llm": { "provider": "OpenAI", "params": { "model": "gpt-4o" } },
  "tts": { "provider": "ElevenLabs", "params": { "voice_id": "Jenny" } },
  "sts": {
    "provider": "OpenAIRealtime",
    "params": { "model": "gpt-4o-audio-preview" }
  },
  "transport": "plivo",
  "pipeline_type": "cascaded" // or "speech-to-speech"
}
```

- Use `pipeline_type` to select between cascaded (STT→LLM→TTS) and STS (speech-to-speech) flows.
- `params` is a free-form dict matching the provider's constructor.

---

## Database-Driven Agent Management

- Store agent configs in MongoDB (one document per agent)
- Fetch config by agent ID at runtime
- UI/dashboard can create/update/delete agent configs
- Validate configs on creation (JSON schema or server-side checks)

---

## Speech-to-Speech (STS) Pipeline

**STS** models (e.g., OpenAI Realtime API) take audio input and return synthesized audio output, skipping explicit STT/LLM/TTS stages.

**Pipeline Example:**

```python
pipeline = Pipeline([
    transport.input(),
    context_agg.user(),
    sts,  # Speech-to-speech model
    context_agg.assistant(),
    transport.output(),
])
```

- Use when you want a more natural, human-like conversational flow.
- Still possible to add context aggregation, function calling, or analytics as needed.

---

## Implementation Guide

1. **Refactor Service Instantiation**
   - Move all provider-specific logic into the registry/factory
   - Remove if/else blocks from pipeline code
2. **Implement Config Loader**
   - Load agent config from MongoDB by agent ID
   - Validate and parse config
3. **Pipeline Factory**
   - Assemble pipeline using the factory pattern
   - Support both cascaded and STS flows
4. **UI Integration**
   - Build a dashboard for agent creation (optional, but recommended)
5. **Testing**
   - Unit test the factory with sample configs for each provider
   - Integration test end-to-end agent creation and call flows

---

## Runtime Flexibility & Hot-Swapping

- **Update agent config in DB** to change providers or parameters
- **Reload config** on each new call/session (or use cache with invalidation)
- **Support failover** by allowing multiple providers in config (e.g., fallback STT)
- **Monitor performance** and log pipeline assembly for debugging

---

## Best Practices & Gotchas

- **Validation:** Always validate configs before pipeline assembly
- **Security:** Store API keys in environment variables, not in DB
- **Observability:** Add logging for pipeline creation, errors, and provider selection
- **Versioning:** Add a `config_version` field to agent configs for future migrations
- **Performance:** Cache configs if DB latency is an issue, but ensure cache invalidation
- **Extensibility:** To add a new provider, just update the registry and UI schema

---

## References

- [PipeCat Documentation](https://docs.pipecat.ai/)
- [AssemblyAI Pipecat Guide](https://www.assemblyai.com/docs/voice-agents/pipecat-intro-guide)
- [OpenAI Realtime API](https://platform.openai.com/docs/guides/text-to-speech)
- [ElevenLabs Conversational AI](https://elevenlabs.io/)
- [Best Practices for Modular Pipelines](https://medium.com/)

---

**This guide is designed to be a living document. Update as you add new providers, pipeline stages, or deployment patterns.**
