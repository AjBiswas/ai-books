"""One-off helper: writes the Part IV and V example files (chapters 21-26). Safe to re-run."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
OLLAMA_CHAT = r'''
def chat(messages, model="qwen3:4b"):
    """Send a conversation to the local model (Ollama) and return its reply text."""
    body = json.dumps({"model": model, "messages": messages, "stream": False, "think": True,
                       "options": {"temperature": 0, "num_predict": 4096}}).encode()
    req = urllib.request.Request("http://localhost:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=900) as r:
        return json.loads(r.read())["message"]["content"].strip()
'''
FILES = {
# ---------- ch21 internet ----------
"ch21/api_response.py": r'''import json

# What a weather API might send back: JSON text. Parse it, then pick out what you need.
raw = '{"city": "Pune", "now": {"temp_c": 31.4, "sky": "sunny"}, "next_hours": [30, 29, 27]}'
data = json.loads(raw)
print(f"{data['city']}: {data['now']['temp_c']}°C, {data['now']['sky']}")
print("coolest in the next hours:", min(data["next_hours"]))
print("status codes to know: 200 OK, 400 bad request, 401 bad key, 404 not found, 429 slow down, 500 server error")
''',
"ch21/local_api.py": r'''# book: no-run
import json
import threading
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):          # a tiny API server, so this runs without internet
    def log_message(self, *a):
        pass
    def reply(self, code, obj):
        data = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(data)
    def do_GET(self):
        if self.path == "/weather?city=pune":
            self.reply(200, {"city": "Pune", "temp_c": 31})
        else:
            self.reply(404, {"error": "unknown city"})
    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        self.reply(200, {"echo": body["text"].upper()})

server = HTTPServer(("127.0.0.1", 8799), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = "http://127.0.0.1:8799"

with urllib.request.urlopen(base + "/weather?city=pune") as r:          # GET: ask for data
    print(r.status, json.loads(r.read()))

req = urllib.request.Request(base + "/shout", data=json.dumps({"text": "hello"}).encode(),
                             headers={"Content-Type": "application/json"}, method="POST")
with urllib.request.urlopen(req) as r:                                  # POST: send data
    print(r.status, json.loads(r.read()))

try:
    urllib.request.urlopen(base + "/weather?city=mars")
except urllib.error.HTTPError as e:                                     # errors come back as exceptions
    print(e.code, json.loads(e.read()))
server.shutdown()
''',
"ch21/call_llm.py": "# book: no-run\nimport json\nimport time\nimport urllib.request\n" + OLLAMA_CHAT + r'''
start = time.perf_counter()
answer = chat([
    {"role": "system", "content": "Answer in one short sentence."},
    {"role": "user", "content": "What is Python used for in AI?"},
])
print(answer)
print(f"({time.perf_counter() - start:.0f} s on a laptop CPU)")
''',
# ---------- ch22 numpy ----------
"ch22/arrays.py": r'''import numpy as np

prices = np.array([40, 60, 50, 15])
print(prices * 1.18)                 # maths on every item at once: no loop
print(prices.sum(), prices.mean(), prices.max())
print(prices[prices > 30])           # keep only the items where the condition is true
grid = np.array([[1, 2, 3], [4, 5, 6]])
print(grid.shape)                    # 2 rows, 3 columns
print(grid.T)                        # swap rows and columns
print(grid.sum(axis=0), grid.sum(axis=1))   # down the columns, across the rows
''',
"ch22/speed.py": r'''import time
import numpy as np

numbers = list(range(1_000_000))
start = time.perf_counter()
total = 0
for n in numbers:
    total += n * n
loop_ms = (time.perf_counter() - start) * 1000

arr = np.arange(1_000_000)
start = time.perf_counter()
total_np = int((arr * arr).sum())
np_ms = (time.perf_counter() - start) * 1000

print(total == total_np)
print(f"python loop: {loop_ms:.0f} ms   numpy: {np_ms:.1f} ms   (~{loop_ms / np_ms:.0f}x faster)")
''',
"ch22/cosine.py": r'''import numpy as np

# Pretend embeddings (real ones have 384+ numbers; these have 4 so you can read them).
emb = {
    "leave policy":    np.array([0.9, 0.1, 0.0, 0.2]),
    "holiday rules":   np.array([0.8, 0.2, 0.1, 0.3]),
    "laptop refresh":  np.array([0.1, 0.9, 0.3, 0.0]),
    "cafeteria menu":  np.array([0.0, 0.1, 0.9, 0.4]),
}

def cosine(a, b):
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))

query = np.array([0.85, 0.15, 0.05, 0.25])      # "how many days off do I get?"
ranked = sorted(emb, key=lambda k: cosine(query, emb[k]), reverse=True)
for k in ranked:
    print(f"{cosine(query, emb[k]):.3f}  {k}")
''',
"ch22/matrix_search.py": r'''import numpy as np

rng = np.random.default_rng(0)
docs = rng.normal(size=(10_000, 384))               # 10,000 documents x 384 numbers each
docs /= np.linalg.norm(docs, axis=1, keepdims=True)  # make every row length 1
query = docs[1234] + rng.normal(scale=0.05, size=384)
query /= np.linalg.norm(query)
scores = docs @ query                               # 10,000 similarities in one line
top = np.argsort(scores)[::-1][:3]
print(docs.shape, scores.shape)
print("best matches:", top.tolist(), np.round(scores[top], 3).tolist())
''',
# ---------- ch23 pandas ----------
"ch23/eval_results.py": r'''import pandas as pd

results = pd.DataFrame({
    "question": ["leave days", "wfh days", "dress code", "gym", "carry forward", "laptop", "leave days", "dress code"],
    "model":    ["small", "small", "small", "small", "big", "big", "big", "big"],
    "language": ["en", "hi", "en", "hi", "en", "hi", "hi", "en"],
    "correct":  [True, True, False, True, True, True, True, True],
    "ms":       [420, 390, 510, 450, 1900, 2100, 1750, 2050],
})
print(results.head(3))
print()
print(results.groupby("model")[["correct", "ms"]].mean())
print()
print(results[results["correct"] == False])
''',
"ch23/slices.py": r'''import pandas as pd

df = pd.DataFrame({
    "model":    ["small"] * 6 + ["big"] * 6,
    "language": ["en", "en", "en", "hi", "hi", "hi"] * 2,
    "correct":  [1, 1, 1, 0, 1, 0,   1, 1, 1, 1, 1, 0],
    "cost_inr": [0.02] * 6 + [0.40] * 6,
})
table = df.pivot_table(index="model", columns="language", values="correct", aggfunc="mean")
print(table.round(2))
summary = df.groupby("model").agg(accuracy=("correct", "mean"), cost=("cost_inr", "sum"))
summary["accuracy_per_rupee"] = summary["accuracy"] / summary["cost"]
print(summary.round(2))
''',
# ---------- ch24 async ----------
"ch24/sequential_vs_async.py": r'''import asyncio
import time

async def fake_model_call(question, seconds):
    await asyncio.sleep(seconds)                 # waiting for the network: the CPU is free
    return f"answer to {question!r}"

async def main():
    questions = [("q1", 1.0), ("q2", 1.0), ("q3", 1.0)]
    start = time.perf_counter()
    for q, s in questions:
        await fake_model_call(q, s)              # one after another
    print(f"one at a time: {time.perf_counter() - start:.1f} s")

    start = time.perf_counter()
    answers = await asyncio.gather(*(fake_model_call(q, s) for q, s in questions))   # all at once
    print(f"all together:  {time.perf_counter() - start:.1f} s")
    print(answers)

asyncio.run(main())
''',
"ch24/semaphore.py": r'''import asyncio
import time

limit = asyncio.Semaphore(2)                      # at most 2 requests in flight (respect rate limits)

async def call(i):
    async with limit:
        print(f"  start {i} at {time.perf_counter() - t0:.1f}s")
        await asyncio.sleep(1)
        return i * i

async def main():
    results = await asyncio.gather(*(call(i) for i in range(5)))
    print(results, f"total {time.perf_counter() - t0:.1f}s")

t0 = time.perf_counter()
asyncio.run(main())
''',
"ch24/threads.py": r'''import time
from concurrent.futures import ThreadPoolExecutor

def slow_download(url):
    time.sleep(0.5)                  # an ordinary (non-async) library that waits on the network
    return f"{url}: done"

urls = [f"https://example.com/page{i}" for i in range(6)]
start = time.perf_counter()
with ThreadPoolExecutor(max_workers=6) as pool:
    for line in pool.map(slow_download, urls):
        print(line)
print(f"6 downloads in {time.perf_counter() - start:.1f} s instead of 3.0 s")
''',
# ---------- ch25 chatbot project ----------
"ch25/chatbot.py": "# book: no-run\n" + r'''"""A command-line chatbot with memory, on your laptop model.
This version plays a scripted conversation so it runs on its own; chatbot_cli.py is the interactive one."""
import json
import urllib.request
from pathlib import Path
''' + OLLAMA_CHAT + r'''
class ChatBot:
    def __init__(self, system, max_messages=8, save_to="chat_history.json"):
        self.system = {"role": "system", "content": system}
        self.history = []
        self.max_messages = max_messages
        self.path = Path(save_to)

    def ask(self, text):
        self.history.append({"role": "user", "content": text})
        recent = self.history[-self.max_messages:]          # memory = the most recent messages
        reply = chat([self.system] + recent)
        self.history.append({"role": "assistant", "content": reply})
        self.path.write_text(json.dumps(self.history, indent=1), encoding="utf-8")
        return reply

    def handle(self, line):
        if line == "/clear":
            self.history.clear()
            return "(memory cleared)"
        if line == "/history":
            return f"({len(self.history)} messages so far)"
        return self.ask(line)

bot = ChatBot("You are Haron, a friendly chai-stall assistant. Reply in one short sentence.")
for line in ["Hi! My name is Asha.", "What's a good snack with chai?", "What is my name?", "/history", "/clear", "What is my name?"]:
    print("you  :", line)
    print("haron:", bot.handle(line))
bot.path.unlink()
''',
"ch25/chatbot_cli.py": "# book: skip\n" + r'''"""Interactive version: run  python chatbot_cli.py  and type. Commands: /clear, /history, /quit"""
from chatbot import ChatBot   # reuse the class above (it runs its demo once on import, then you chat)

bot = ChatBot("You are Haron, a friendly assistant. Keep answers short.")
while True:
    line = input("you  : ").strip()
    if line in ("/quit", "/exit"):
        break
    if line:
        print("haron:", bot.handle(line))
''',
# ---------- ch26 RAG + agent project ----------
"ch26/mini_rag.py": "# book: no-run\n" + r'''"""Mini RAG: embed a few documents, find the closest ones to a question, answer from them."""
import json
import urllib.request
import numpy as np
''' + OLLAMA_CHAT + r'''
def embed(texts):
    body = json.dumps({"model": "all-minilm", "input": texts}).encode()
    req = urllib.request.Request("http://localhost:11434/api/embed", data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=300) as r:
        return np.array(json.loads(r.read())["embeddings"])

DOCS = [
    "Leave: employees get 24 paid days a year; up to 8 unused days carry forward.",
    "Travel: book economy for flights under 6 hours; business class above 6 hours with VP approval.",
    "Laptops: refreshed every 3 years; report a lost laptop to IT within 24 hours.",
    "Expenses: submit claims within 30 days; meals up to INR 1,500 per day while travelling.",
]
doc_vecs = embed(DOCS)
doc_vecs /= np.linalg.norm(doc_vecs, axis=1, keepdims=True)

def answer(question, k=2):
    q = embed([question])[0]
    q /= np.linalg.norm(q)
    best = np.argsort(doc_vecs @ q)[::-1][:k]              # cosine similarity, top k
    context = "\n".join(f"[{i}] {DOCS[i]}" for i in best)
    reply = chat([{"role": "system", "content": "Answer only from the documents and cite [number]. If they don't say, reply: I don't know."},
                  {"role": "user", "content": f"Documents:\n{context}\n\nQuestion: {question}"}])
    return best.tolist(), reply

for q in ["How many leave days can I carry forward?", "Can I fly business class to Delhi (2 hours)?", "What's the dress code?"]:
    used, reply = answer(q)
    print(f"Q: {q}\n   docs {used} -> {reply}")
''',
"ch26/mini_agent.py": "# book: no-run\n" + r'''"""Mini agent: the model picks tools by replying with JSON; our code runs them; repeat until done."""
import json
import re
import urllib.request
''' + OLLAMA_CHAT + r'''
TOOLS = {}
def tool(fn):                                 # the decorator from Chapter 18
    TOOLS[fn.__name__] = fn
    return fn

@tool
def inr_rate(currency: str) -> float:
    """INR per unit of a currency (made-up snapshot)."""
    return {"USD": 84.1, "EUR": 91.3, "AED": 22.9}[currency.upper()]

@tool
def multiply(a: float, b: float) -> float:
    """Multiply two numbers."""
    return round(a * b, 2)

SYSTEM = ("You are a currency agent. Tools: " + "; ".join(f"{n}: {f.__doc__}" for n, f in TOOLS.items()) +
          '\nTo use a tool reply ONLY with JSON like {"tool": "multiply", "args": {"a": 2, "b": 3}}.'
          '\nWhen you know the answer reply ONLY with JSON like {"final": "..."}.')

messages = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": "How many rupees is 250 US dollars?"}]
for step in range(1, 7):                      # a loop with a step limit (Chapter 6)
    reply = chat(messages)
    try:
        action = json.loads(re.search(r"\{.*\}", reply, re.S).group(0))
    except (AttributeError, json.JSONDecodeError):    # Chapter 12: never trust model output
        messages += [{"role": "assistant", "content": reply}, {"role": "user", "content": "Reply with one JSON object."}]
        continue
    if "final" in action:
        print(f"step {step}: FINAL -> {action['final']}")
        break
    result = TOOLS[action["tool"]](**action["args"])  # Chapter 10: look up the function, unpack the args
    print(f"step {step}: {action['tool']}({action['args']}) -> {result}")
    messages += [{"role": "assistant", "content": reply}, {"role": "user", "content": f"Tool result: {result}"}]
print("check:", 250 * 84.1)
''',
}
for rel, text in FILES.items():
    p = os.path.join(HERE, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8", newline="\n").write(text)
print(len(FILES), "files")
