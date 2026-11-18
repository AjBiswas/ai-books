"""One-off helper: writes the Part II example files (chapters 7-13). Safe to re-run."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = {
# ---------- ch07 lists ----------
"ch07/list_basics.py": r'''# book: trace
menu = ["chai", "coffee", "lassi"]
menu.append("samosa")        # add to the end
menu.insert(1, "green tea")  # add at position 1
menu.remove("coffee")        # take out by value
first = menu[0]
count = len(menu)
print(menu, first, count)
''',
"ch07/list_ops.py": r'''scores = [72, 95, 64, 88, 95]
print(sorted(scores))                 # a new sorted list
print(sorted(scores, reverse=True))
print(max(scores), min(scores), sum(scores))
print(sum(scores) / len(scores))      # average
print(scores.count(95), scores.index(88))
print(scores[1:3], scores[-2:])       # slicing works like strings
print(95 in scores)
scores.sort()                         # sorts the list itself
print(scores)
''',
"ch07/same_list.py": r'''# book: trace
a = [1, 2, 3]
b = a            # b is a second label on the SAME list
b.append(4)
c = a.copy()     # c is a new, separate list
c.append(5)
print(a, b, c)
''',
"ch07/chat_history.py": r'''# A chat app keeps the conversation as a list of messages, oldest first.
history = []
history.append("user: Hi!")
history.append("assistant: Hello, how can I help?")
history.append("user: Is the shop open on Sunday?")
print(len(history), "messages")
recent = history[-2:]                 # only the last 2 fit our small budget
for line in recent:
    print(line)
''',
# ---------- ch08 tuples & sets ----------
"ch08/tuples.py": r'''point = (12.97, 77.59)          # (latitude, longitude) of Bengaluru
lat, lon = point                 # unpacking
print(lat, lon)
city = ("Pune", 411001, "MH")
name, pin, state = city
print(f"{name} {pin} ({state})")
def min_max(numbers):
    return min(numbers), max(numbers)    # a function can return a tuple
low, high = min_max([7, 2, 9, 4])
print(low, high)
''',
"ch08/tuple_error.py": r'''point = (12.97, 77.59)
point[0] = 13.0      # tuples can't be changed
''',
"ch08/sets.py": r'''tags = ["refund", "late", "refund", "angry", "late", "refund"]
unique = set(tags)
print(unique, len(unique))
seen_a = {"chai", "coffee", "lassi"}
seen_b = {"coffee", "juice"}
print(seen_a & seen_b)     # in both
print(seen_a | seen_b)     # in either
print(seen_a - seen_b)     # only in a
print("chai" in seen_a)
''',
"ch08/dedupe_chunks.py": r'''# RAG systems often fetch the same passage twice; keep only the first of each.
retrieved = ["Leave: 24 days", "Travel: economy", "Leave: 24 days", "Laptops: 3 years", "Travel: economy"]
seen = set()
unique = []
for chunk in retrieved:
    if chunk not in seen:
        seen.add(chunk)
        unique.append(chunk)
print(unique)
''',
# ---------- ch09 dicts ----------
"ch09/dict_basics.py": r'''# book: trace
prices = {"chai": 40, "coffee": 60}
prices["lassi"] = 50          # add a new key
prices["chai"] = 45           # change a value
cost = prices["coffee"]
missing = prices.get("juice", 0)   # safe lookup with a default
print(prices, cost, missing)
''',
"ch09/loop_dict.py": r'''stock = {"chai": 120, "coffee": 35, "lassi": 0}
for item, qty in stock.items():
    status = "out of stock" if qty == 0 else f"{qty} left"
    print(f"{item:7} {status}")
print(list(stock.keys()))
print(sum(stock.values()))
print("chai" in stock, "juice" in stock)
''',
"ch09/key_error.py": r'''prices = {"chai": 40}
print(prices["juice"])       # asking for a key that isn't there
''',
"ch09/messages.py": r'''# This is EXACTLY the shape every chat model API expects.
messages = [
    {"role": "system", "content": "You are a helpful assistant for Acme."},
    {"role": "user", "content": "Is the shop open on Sunday?"},
]
reply = {"role": "assistant", "content": "Yes, 10 AM to 6 PM."}
messages.append(reply)
for m in messages:
    print(f"{m['role']:>9}: {m['content']}")
print("words sent so far:", sum(len(m["content"].split()) for m in messages))
''',
"ch09/nested.py": r'''order = {
    "id": "ORD-77",
    "customer": {"name": "Asha", "city": "Pune"},
    "items": [{"name": "chai", "qty": 2, "price": 40}, {"name": "samosa", "qty": 3, "price": 15}],
}
print(order["customer"]["city"])
total = 0
for item in order["items"]:
    total += item["qty"] * item["price"]
print("total:", total)
''',
# ---------- ch10 functions ----------
"ch10/define_call.py": r'''# book: trace
def chai_bill(cups, price=40):
    total = cups * price
    return total

asha = chai_bill(3)
ravi = chai_bill(2, price=45)
print(asha, ravi)
''',
"ch10/greet.py": r'''def greet(name, language="en"):
    """Return a greeting in English or Hinglish."""
    if language == "hi":
        return f"Namaste {name}, kaise ho?"
    return f"Hello {name}, how are you?"

print(greet("Asha"))
print(greet("Ravi", language="hi"))
print(greet(language="hi", name="Meera"))    # keyword arguments can go in any order
help(greet)
''',
"ch10/scope.py": r'''# book: trace
total = 100
def add_tax(amount):
    total = amount * 1.18     # a NEW local name, not the outer total
    return total

with_tax = add_tax(50)
print(with_tax, total)
''',
"ch10/tools.py": r'''# To an AI agent, a "tool" is just a Python function plus a description.
def get_weather(city):
    fake = {"pune": "sunny, 31°C", "delhi": "hazy, 24°C"}
    return fake.get(city.lower(), "unknown city")

def add(a, b):
    return a + b

TOOLS = {"get_weather": get_weather, "add": add}   # name -> function

# Pretend the model replied with this tool request:
request = {"tool": "get_weather", "args": {"city": "Pune"}}
fn = TOOLS[request["tool"]]
print(fn(**request["args"]))
print(TOOLS["add"](2, 3))
''',
"ch10/no_return.py": r'''def show_total(a, b):
    print("total is", a + b)     # prints, but returns nothing

result = show_total(2, 3)
print("result:", result)        # a function without return gives None
''',
# ---------- ch11 more functions ----------
"ch11/args_kwargs.py": r'''def total(*prices):              # any number of positional values -> a tuple
    return sum(prices)

def make_request(model, **options):   # any number of named values -> a dict
    print("model:", model, "options:", options)

print(total(40, 15, 60))
make_request("qwen3:4b", temperature=0.2, max_tokens=300)
settings = {"temperature": 0.7, "stream": True}
make_request("small-model", **settings)      # unpack a dict into named arguments
''',
"ch11/recursion.py": r'''# book: trace
def countdown(n):
    if n == 0:
        return "liftoff"
    print(n)
    return countdown(n - 1)

result = countdown(3)
print(result)
''',
"ch11/factorial.py": r'''def factorial(n):
    if n <= 1:               # base case: stop here
        return 1
    return n * factorial(n - 1)

for n in range(1, 7):
    print(n, factorial(n))
''',
"ch11/lambda_sort.py": r'''results = [
    {"model": "big", "score": 0.91, "cost": 12.0},
    {"model": "small", "score": 0.84, "cost": 0.8},
    {"model": "medium", "score": 0.90, "cost": 3.1},
]
by_score = sorted(results, key=lambda r: r["score"], reverse=True)
print([r["model"] for r in by_score])
by_value = sorted(results, key=lambda r: r["score"] / r["cost"], reverse=True)   # quality per rupee
print([r["model"] for r in by_value])
double = lambda x: x * 2
print(double(21))
''',
"ch11/functions_are_values.py": r'''def shout(text):
    return text.upper() + "!"

def whisper(text):
    return text.lower() + "..."

def apply(style, text):          # a function that takes a function
    return style(text)

print(apply(shout, "Hello"))
print(apply(whisper, "Hello"))
pipeline = [str.strip, str.lower, shout]
text = "  Mixed Case Input  "
for step in pipeline:
    text = step(text)
print(text)
''',
# ---------- ch12 errors ----------
"ch12/traceback_demo.py": r'''def average(numbers):
    return sum(numbers) / len(numbers)

def report(name, numbers):
    print(name, "average:", average(numbers))

report("week 1", [3, 4, 5])
report("week 2", [])          # empty list -> division by zero
''',
"ch12/try_except.py": r'''# book: trace
def to_number(text):
    try:
        return int(text)
    except ValueError:
        return None

a = to_number("42")
b = to_number("forty")
print(a, b)
''',
"ch12/full_try.py": r'''import json

raw_replies = ['{"answer": "yes"}', 'Sure! {"answer": "no"', '{"answer": "maybe"}']
for raw in raw_replies:
    try:
        data = json.loads(raw)
    except json.JSONDecodeError as e:
        print("bad JSON from the model:", e.msg)
    else:
        print("parsed:", data["answer"])      # runs only if no error happened
    finally:
        print("  (checked one reply)")         # runs every time
''',
"ch12/raise_custom.py": r'''class BudgetExceeded(Exception):
    """Raised when a request would go over the spending limit."""

def charge(spent, cost, limit=100):
    if spent + cost > limit:
        raise BudgetExceeded(f"{spent} + {cost} is over the limit of {limit}")
    return spent + cost

spent = 0
for cost in [30, 40, 50]:
    try:
        spent = charge(spent, cost)
        print("ok, spent", spent)
    except BudgetExceeded as e:
        print("stopped:", e)
''',
"ch12/retry.py": r'''import random

random.seed(3)                         # fixed seed so the run is repeatable
def flaky_api():
    if random.random() < 0.6:
        raise ConnectionError("server busy")
    return "answer"

for attempt in range(1, 6):
    try:
        print("attempt", attempt, "->", flaky_api())
        break
    except ConnectionError as e:
        wait = 2 ** attempt
        print(f"attempt {attempt} failed ({e}); would wait {wait}s")
else:
    print("gave up after 5 attempts")
''',
# ---------- ch13 files ----------
"ch13/write_read.py": r'''from pathlib import Path

notes = Path("notes.txt")
notes.write_text("chai 40\ncoffee 60\nlassi 50\n", encoding="utf-8")

with open(notes, encoding="utf-8") as f:       # 'with' closes the file for you
    for line in f:
        item, price = line.split()
        print(f"{item:>7}: {int(price)} rupees")

with open(notes, "a", encoding="utf-8") as f:  # "a" = append to the end
    f.write("samosa 15\n")
print(notes.read_text(encoding="utf-8").splitlines())
print(notes.exists(), notes.suffix, notes.stat().st_size, "bytes")
notes.unlink()                                  # delete the file
''',
"ch13/json_file.py": r'''import json
from pathlib import Path

config = {"model": "qwen3:4b", "temperature": 0.2, "tools": ["search", "calculator"]}
path = Path("config.json")
path.write_text(json.dumps(config, indent=2), encoding="utf-8")
print(path.read_text(encoding="utf-8"))
loaded = json.loads(path.read_text(encoding="utf-8"))
print(loaded["tools"][1], type(loaded["temperature"]).__name__)
path.unlink()
''',
"ch13/jsonl_dataset.py": r'''import json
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
''',
"ch13/csv_file.py": r'''import csv
from pathlib import Path

path = Path("orders.csv")
path.write_text("id,city,amount\nORD-1,Pune,1899\nORD-2,Delhi,640\nORD-3,Pune,2100\n", encoding="utf-8")
with open(path, newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))           # each row becomes a dict
print(rows[0])
pune = sum(int(r["amount"]) for r in rows if r["city"] == "Pune")
print("Pune total:", pune)
path.unlink()
''',
"ch13/missing_file.py": r'''with open("does_not_exist.txt", encoding="utf-8") as f:
    print(f.read())
''',
}
for rel, text in FILES.items():
    p = os.path.join(HERE, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8", newline="\n").write(text)
print(len(FILES), "files")
