import json
from pathlib import Path

config = {"model": "qwen3:4b", "temperature": 0.2, "tools": ["search", "calculator"]}
path = Path("config.json")
path.write_text(json.dumps(config, indent=2), encoding="utf-8")
print(path.read_text(encoding="utf-8"))
loaded = json.loads(path.read_text(encoding="utf-8"))
print(loaded["tools"][1], type(loaded["temperature"]).__name__)
path.unlink()
