# book: no-run
"""Mini RAG: embed a few documents, find the closest ones to a question, answer from them."""
import json
import urllib.request
import numpy as np

def chat(messages, model="qwen3:4b"):
    """Send a conversation to the local model (Ollama) and return its reply text."""
    body = json.dumps({"model": model, "messages": messages, "stream": False, "think": True,
                       "options": {"temperature": 0, "num_predict": 4096}}).encode()
    req = urllib.request.Request("http://localhost:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=900) as r:
        return json.loads(r.read())["message"]["content"].strip()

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
