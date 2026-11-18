# book: no-run
"""Mini agent: the model picks tools by replying with JSON; our code runs them; repeat until done."""
import json
import re
import urllib.request

def chat(messages, model="qwen3:4b"):
    """Send a conversation to the local model (Ollama) and return its reply text."""
    body = json.dumps({"model": model, "messages": messages, "stream": False, "think": True,
                       "options": {"temperature": 0, "num_predict": 4096}}).encode()
    req = urllib.request.Request("http://localhost:11434/api/chat", data=body,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=900) as r:
        return json.loads(r.read())["message"]["content"].strip()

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
          '\nYou do NOT know any exchange rates and must not do arithmetic yourself: always call the tools.'
          '\nTo use a tool reply ONLY with JSON like {"tool": "inr_rate", "args": {"currency": "USD"}}.'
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
