# book: no-run
import json
import time
import urllib.request

def chat(messages, model="qwen3:4b"):
    """Send a conversation to the local model (Ollama) and return its reply text."""
    body = json.dumps({"model": model, "messages": messages, "stream": False, "think": True,
                       "options": {"temperature": 0, "num_predict": 4096}}).encode()
    req = urllib.request.Request("http://localhost:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=900) as r:
        return json.loads(r.read())["message"]["content"].strip()

start = time.perf_counter()
answer = chat([
    {"role": "system", "content": "Answer in one short sentence."},
    {"role": "user", "content": "What is Python used for in AI?"},
])
print(answer)
print(f"({time.perf_counter() - start:.0f} s on a laptop CPU)")
