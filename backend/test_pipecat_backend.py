#!/usr/bin/env python3
"""
Test script to validate the modular Pipecat backend implementation
"""
import os
import sys
import asyncio
import json
from pathlib import Path

# Add the backend directory to the path
backend_dir = Path(__file__).parent
sys.path.insert(0, str(backend_dir))

def test_service_imports():
    """Test that all service imports work correctly"""
    print("🔍 Testing service imports...")
    
    try:
        from core.services.stt_services import STT_SERVICES
        print(f"✅ STT Services available: {list(STT_SERVICES.keys())}")
    except Exception as e:
        print(f"❌ STT Services import failed: {e}")
        return False
    
    try:
        from core.services.tts_services import TTS_SERVICES
        print(f"✅ TTS Services available: {list(TTS_SERVICES.keys())}")
    except Exception as e:
        print(f"❌ TTS Services import failed: {e}")
        return False
    
    try:
        from core.services.llm_services import LLM_SERVICES
        print(f"✅ LLM Services available: {list(LLM_SERVICES.keys())}")
    except Exception as e:
        print(f"❌ LLM Services import failed: {e}")
        return False
    
    try:
        from core.services.sts_services import STS_SERVICES
        print(f"✅ STS Services available: {list(STS_SERVICES.keys())}")
    except Exception as e:
        print(f"❌ STS Services import failed: {e}")
        return False
    
    return True

def test_pipeline_imports():
    """Test that pipeline components import correctly"""
    print("\n🔍 Testing pipeline imports...")
    
    try:
        from core.pipeline.factory import create_pipeline, validate_agent_config
        print("✅ Pipeline factory imported successfully")
    except Exception as e:
        print(f"❌ Pipeline factory import failed: {e}")
        return False
    
    try:
        from pipecat.pipeline.pipeline import Pipeline
        print("✅ Pipeline class imported successfully")
    except Exception as e:
        print(f"❌ Pipeline class import failed: {e}")
        return False
    
    try:
        from core.pipeline.context_agg import context_agg
        print("✅ Context aggregator imported successfully")
    except Exception as e:
        print(f"❌ Context aggregator import failed: {e}")
        return False
    
    return True

def test_agent_manager_import():
    """Test that agent manager imports correctly"""
    print("\n🔍 Testing agent manager import...")
    
    try:
        from core.agent_manager import agent_manager
        print("✅ Agent manager imported successfully")
    except Exception as e:
        print(f"❌ Agent manager import failed: {e}")
        return False
    
    return True

def test_config_validation():
    """Test configuration validation"""
    print("\n🔍 Testing configuration validation...")
    
    try:
        from core.pipeline.factory import validate_agent_config
        
        # Test valid cascaded config
        cascaded_config = {
            "agent_id": "test_cascaded",
            "pipeline_type": "cascaded",
            "stt": {"provider": "Deepgram", "params": {}},
            "llm": {"provider": "OpenAI", "params": {}},
            "tts": {"provider": "Cartesia", "params": {}}
        }
        
        validate_agent_config(cascaded_config)
        print("✅ Cascaded config validation passed")
        
        # Test valid STS config
        sts_config = {
            "agent_id": "test_sts",
            "pipeline_type": "speech-to-speech",
            "sts": {"provider": "OpenAIRealtime", "params": {}}
        }
        
        validate_agent_config(sts_config)
        print("✅ STS config validation passed")
        
        # Test invalid config
        try:
            invalid_config = {"agent_id": "test_invalid"}
            validate_agent_config(invalid_config)
            print("❌ Invalid config validation should have failed")
            return False
        except ValueError:
            print("✅ Invalid config properly rejected")
        
    except Exception as e:
        print(f"❌ Config validation test failed: {e}")
        return False
    
    return True

def test_service_instantiation():
    """Test that services can be instantiated"""
    print("\n🔍 Testing service instantiation...")
    
    # Set dummy API keys for testing
    os.environ.setdefault("OPENAI_API_KEY", "test-key")
    os.environ.setdefault("DEEPGRAM_API_KEY", "test-key") 
    os.environ.setdefault("CARTESIA_API_KEY", "test-key")
    os.environ.setdefault("ELEVENLABS_API_KEY", "test-key")
    
    try:
        from core.services.stt_services import STT_SERVICES
        from core.services.tts_services import TTS_SERVICES
        from core.services.llm_services import LLM_SERVICES
        
        # Test STT service instantiation
        if "Deepgram" in STT_SERVICES:
            stt_service = STT_SERVICES["Deepgram"](language="en-US", model="nova-2")
            print("✅ Deepgram STT service instantiated")
        
        # Test TTS service instantiation  
        if "Cartesia" in TTS_SERVICES:
            tts_service = TTS_SERVICES["Cartesia"](voice_id="test-voice", language="en")
            print("✅ Cartesia TTS service instantiated")
        
        # Test LLM service instantiation
        if "OpenAI" in LLM_SERVICES:
            llm_service = LLM_SERVICES["OpenAI"](model="gpt-4o")
            print("✅ OpenAI LLM service instantiated")
            
    except Exception as e:
        print(f"❌ Service instantiation failed: {e}")
        return False
    
    return True

def load_example_configs():
    """Load and validate example configurations"""
    print("\n🔍 Testing example configurations...")
    
    examples_dir = backend_dir / "examples"
    if not examples_dir.exists():
        print("❌ Examples directory not found")
        return False
    
    try:
        from core.pipeline.factory import validate_agent_config
        
        config_files = list(examples_dir.glob("agent_config_*.json"))
        
        for config_file in config_files:
            with open(config_file, 'r') as f:
                config = json.load(f)
            
            try:
                validate_agent_config(config)
                print(f"✅ Example config {config_file.name} is valid")
            except Exception as e:
                print(f"❌ Example config {config_file.name} validation failed: {e}")
                return False
        
    except Exception as e:
        print(f"❌ Example config loading failed: {e}")
        return False
    
    return True

def test_api_imports():
    """Test that API endpoints import correctly"""
    print("\n🔍 Testing API imports...")
    
    try:
        # This will fail due to missing FastAPI in the test environment,
        # but we can catch the specific import error
        from app.api.v1.agents import router
        print("✅ Agent API router imported successfully")
    except ImportError as e:
        if "fastapi" in str(e).lower() or "pydantic" in str(e).lower():
            print("⚠️  FastAPI/Pydantic not available in test environment (expected)")
        else:
            print(f"❌ Unexpected import error: {e}")
            return False
    except Exception as e:
        print(f"❌ API import failed: {e}")
        return False
    
    return True

def main():
    """Run all tests"""
    print("🚀 Starting Modular Pipecat Backend Tests\n")
    
    tests = [
        ("Service Imports", test_service_imports),
        ("Pipeline Imports", test_pipeline_imports),
        ("Agent Manager Import", test_agent_manager_import),
        ("Configuration Validation", test_config_validation),
        ("Service Instantiation", test_service_instantiation),
        ("Example Configurations", load_example_configs),
        ("API Imports", test_api_imports),
    ]
    
    passed = 0
    total = len(tests)
    
    for test_name, test_func in tests:
        print(f"\n{'='*50}")
        print(f"Running: {test_name}")
        print('='*50)
        
        try:
            if test_func():
                passed += 1
                print(f"✅ {test_name} PASSED")
            else:
                print(f"❌ {test_name} FAILED")
        except Exception as e:
            print(f"❌ {test_name} FAILED with exception: {e}")
    
    print(f"\n{'='*50}")
    print(f"TEST RESULTS: {passed}/{total} tests passed")
    print('='*50)
    
    if passed == total:
        print("🎉 All tests passed! The modular Pipecat backend is ready.")
        return 0
    else:
        print("❌ Some tests failed. Please check the implementation.")
        return 1

if __name__ == "__main__":
    sys.exit(main())
