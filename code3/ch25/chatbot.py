# book: no-run
"""A command-line chatbot with memory, on your laptop model.
This version plays a scripted conversation so it runs on its own; chatbot_cli.py is the interactive one."""
import json
import urllib.request
from pathlib import Path

def chat(messages, model="qwen3:4b"):
    """Send a conversation to the local model (Ollama) and return its reply text."""
    body = json.dumps({"model": model, "messages": messages, "stream": False, "think": True,
                       "options": {"temperature": 0, "num_predict": 4096}}).encode()
    req = urllib.request.Request("http://localhost:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=900) as r:
        return json.loads(r.read())["message"]["content"].strip()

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
