import json

def read_jsonl(lines):
    """Yield one example at a time, so a million-line dataset never fills memory."""
    for line in lines:
        line = line.strip()
        if line:
            yield json.loads(line)

fake_file = ['{"q": "Leave days?", "a": "24"}', "", '{"q": "WFH?", "a": "2"}']
for example in read_jsonl(fake_file):
    print(example["q"], "->", example["a"])
