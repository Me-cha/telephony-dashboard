import jsonschema
import json
from pathlib import Path

SCHEMA_PATH = Path(__file__).parent.parent / "schemas" / "agent_config_schema.json"

with open(SCHEMA_PATH) as f:
    AGENT_CONFIG_SCHEMA = json.load(f)

def validate_agent_config(config: dict):
    jsonschema.validate(instance=config, schema=AGENT_CONFIG_SCHEMA)
