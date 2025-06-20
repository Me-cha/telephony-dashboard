#!/usr/bin/env python3
"""
Installation Verification Script for Modular Pipecat Backend
Run this script to verify that all dependencies are installed correctly.
"""

import sys
import importlib.util

def check_module(module_name, package_name=None):
    """Check if a module can be imported"""
    try:
        spec = importlib.util.find_spec(module_name)
        if spec is None:
            return False, f"Module '{module_name}' not found"
        
        # Try to actually import it
        module = importlib.import_module(module_name)
        return True, f"✅ {package_name or module_name}"
    except Exception as e:
        return False, f"❌ {package_name or module_name}: {str(e)}"

def verify_installation():
    """Verify that all required packages are installed"""
    print("🔍 Verifying Pipecat Backend Installation...")
    print("=" * 50)
    
    # Core dependencies
    dependencies = [
        ("fastapi", "FastAPI"),
        ("uvicorn", "Uvicorn"),
        ("pydantic", "Pydantic"),
        ("dotenv", "python-dotenv"),
        ("motor", "Motor (MongoDB)"),
        ("pymongo", "PyMongo"),
        ("openai", "OpenAI"),
        ("anthropic", "Anthropic"),
        ("deepgram", "Deepgram SDK"),
        ("google.generativeai", "Google Generative AI"),
        ("jsonschema", "JSON Schema"),
        ("langfuse", "Langfuse"),
        ("plivo", "Plivo"),
    ]
    
    print("\n📦 Core Dependencies:")
    failed_deps = []
    for module, name in dependencies:
        success, message = check_module(module, name)
        print(f"  {message}")
        if not success:
            failed_deps.append(name)
    
    # Pipecat specific check
    print("\n🤖 Pipecat AI Framework:")
    try:
        import pipecat
        print(f"  ✅ Pipecat AI: {pipecat.__version__}")
        
        # Check core pipecat modules
        pipecat_modules = [
            ("pipecat.services.openai.stt", "OpenAI STT"),
            ("pipecat.services.openai.tts", "OpenAI TTS"),
            ("pipecat.services.openai.llm", "OpenAI LLM"),
            ("pipecat.services.deepgram.stt", "Deepgram STT"),
            ("pipecat.services.cartesia.tts", "Cartesia TTS"),
            ("pipecat.services.elevenlabs.tts", "ElevenLabs TTS"),
            ("pipecat.services.anthropic.llm", "Anthropic LLM"),
            ("pipecat.pipeline.pipeline", "Pipeline"),
            ("pipecat.transports.network.websocket_server", "WebSocket Transport"),
        ]
        
        for module, name in pipecat_modules:
            success, message = check_module(module, name)
            print(f"  {message}")
            if not success:
                failed_deps.append(name)
                
    except ImportError as e:
        print(f"  ❌ Pipecat AI: {e}")
        failed_deps.append("Pipecat AI")
    
    # Check our custom modules
    print("\n🔧 Custom Backend Modules:")
    backend_modules = [
        ("core.services.stt_services", "STT Services"),
        ("core.services.tts_services", "TTS Services"),
        ("core.services.llm_services", "LLM Services"),
        ("core.services.sts_services", "STS Services"),
        ("core.pipeline.factory", "Pipeline Factory"),
        ("core.agent_manager", "Agent Manager"),
        ("app.main", "FastAPI App"),
    ]
    
    for module, name in backend_modules:
        success, message = check_module(module, name)
        print(f"  {message}")
        if not success:
            failed_deps.append(name)
    
    # Summary
    print("\n" + "=" * 50)
    if failed_deps:
        print(f"❌ Installation FAILED - {len(failed_deps)} issues found:")
        for dep in failed_deps:
            print(f"  - {dep}")
        print("\n💡 Try running: pip install -r requirements.txt")
        return False
    else:
        print("🎉 Installation SUCCESSFUL - All dependencies are working!")
        print("\n🚀 You can now run the backend with:")
        print("   uvicorn app.main:app --reload")
        return True

if __name__ == "__main__":
    success = verify_installation()
    sys.exit(0 if success else 1)
