import json
from pathlib import Path

# JSONL: one JSON object per line. Fine-tuning and eval datasets use this format.
rows = [
    {"question": "How many leave days?", "answer": "24"},
    {"question": "Dress code?", "answer": "I don't know"},
    {"question": "WFH days per week?", "answer": "2"},
]
path = Path("evals.jsonl")
with open(path, "w", encoding="utf-8") as f:
    for row in rows:
        f.write(json.dumps(row) + "\n")

loaded = [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines()]
print(len(loaded), "examples")
print(loaded[1])
path.unlink()
