"""One-off helper: writes the Part III example files (chapters 14-20). Safe to re-run."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = {
# ---------- ch14 modules ----------
"ch14/stdlib_tour.py": r'''import math
import random
import statistics
from collections import Counter
from datetime import date, timedelta

print(math.sqrt(144), math.pi)
random.seed(7)                               # same seed -> same "random" numbers every run
print(random.choice(["chai", "coffee", "lassi"]), random.randint(1, 6))
print(statistics.mean([3, 4, 5, 10]), statistics.median([3, 4, 5, 10]))
words = "the cat sat on the mat the end".split()
print(Counter(words).most_common(2))
launch = date(2026, 11, 1)
print(launch + timedelta(days=14), (date(2026, 12, 25) - launch).days, "days to go")
''',
"ch14/pricing.py": r'''"""A tiny module of our own: anything defined here can be imported elsewhere."""
GST = 0.18

def with_gst(amount):
    return round(amount * (1 + GST), 2)

if __name__ == "__main__":          # runs only when this file is started directly
    print("pricing.py self-test:", with_gst(100))
''',
"ch14/use_module.py": r'''# book: no-run
import pricing                       # finds pricing.py in the same folder
from pricing import with_gst, GST

print(pricing.with_gst(250))
print(with_gst(40), "GST rate", GST)
''',
# ---------- ch15 classes ----------
"ch15/agent_class.py": r'''# book: trace
class Agent:
    def __init__(self, name, model):
        self.name = name
        self.model = model
        self.history = []

    def ask(self, question):
        self.history.append(question)
        return f"[{self.model}] {self.name} got: {question}"

support = Agent("support-bot", "small-model")
reply = support.ask("Where is my order?")
print(reply)
print(len(support.history))
''',
"ch15/two_objects.py": r'''class Counter:
    def __init__(self):
        self.count = 0

    def tick(self, by=1):
        self.count += by
        return self.count

tokens_in = Counter()
tokens_out = Counter()
tokens_in.tick(1200)
tokens_out.tick(300)
tokens_in.tick(800)
print(tokens_in.count, tokens_out.count)     # each object keeps its own data
print(type(tokens_in).__name__, isinstance(tokens_in, Counter))
''',
"ch15/budget_class.py": r'''class Budget:
    """Tracks spending for one team and refuses to go over the limit."""

    def __init__(self, team, limit_inr):
        self.team = team
        self.limit = limit_inr
        self.spent = 0.0

    def can_spend(self, amount):
        return self.spent + amount <= self.limit

    def spend(self, amount):
        if not self.can_spend(amount):
            raise ValueError(f"{self.team}: {amount} would exceed the {self.limit} limit")
        self.spent += amount

    def remaining(self):
        return self.limit - self.spent

b = Budget("marketing", 500)
for cost in [120, 200, 150, 90]:
    try:
        b.spend(cost)
        print(f"spent {cost:>3}, remaining {b.remaining():.0f}")
    except ValueError as e:
        print("refused:", e)
''',
# ---------- ch16 inheritance ----------
"ch16/tools_inherit.py": r'''class Tool:
    name = "tool"
    description = "does something"

    def run(self, text):
        raise NotImplementedError

    def describe(self):
        return f"{self.name}: {self.description}"

class UpperTool(Tool):
    name = "upper"
    description = "turns text into capitals"

    def run(self, text):
        return text.upper()

class WordCountTool(Tool):
    name = "word_count"
    description = "counts the words in text"

    def run(self, text):
        return len(text.split())

tools = [UpperTool(), WordCountTool()]
for t in tools:
    print(t.describe(), "->", t.run("hello from haron"))
print(isinstance(tools[0], Tool))
''',
"ch16/super_init.py": r'''class Model:
    def __init__(self, name, price_per_m):
        self.name = name
        self.price_per_m = price_per_m

    def cost(self, tokens):
        return tokens * self.price_per_m / 1_000_000

class LocalModel(Model):
    def __init__(self, name):
        super().__init__(name, price_per_m=0.0)   # reuse the parent's setup
        self.runs_on = "your laptop"

cloud = Model("big-cloud-model", 3.0)
local = LocalModel("qwen3:4b")
for m in (cloud, local):
    print(f"{m.name}: 1M tokens cost ${m.cost(1_000_000):.2f}")
print(local.runs_on)
''',
"ch16/dunder.py": r'''class Conversation:
    def __init__(self):
        self.messages = []

    def add(self, role, content):
        self.messages.append({"role": role, "content": content})
        return self                     # returning self lets calls chain

    def __len__(self):                  # makes len(convo) work
        return len(self.messages)

    def __repr__(self):                 # how the object prints
        return f"Conversation({len(self)} messages)"

    def __iter__(self):                 # makes "for m in convo" work
        return iter(self.messages)

convo = Conversation().add("user", "Hi").add("assistant", "Hello!")
print(convo, len(convo))
for m in convo:
    print(m["role"], "->", m["content"])
''',
"ch16/dataclass_msg.py": r'''from dataclasses import dataclass, field

@dataclass
class Message:
    role: str
    content: str
    tokens: int = 0

@dataclass
class Chat:
    model: str
    messages: list = field(default_factory=list)

m = Message("user", "Is the shop open?", tokens=6)
print(m)                                  # a readable repr for free
print(m == Message("user", "Is the shop open?", 6))   # and == compares fields
chat = Chat("qwen3:4b")
chat.messages.append(m)
print(chat)
''',
# ---------- ch17 comprehensions & generators ----------
"ch17/comprehensions.py": r'''prices = [40, 60, 50, 15, 120]
with_gst = [round(p * 1.18) for p in prices]
cheap = [p for p in prices if p < 50]
print(with_gst)
print(cheap)
menu = ["chai", "coffee", "lassi"]
lengths = {item: len(item) for item in menu}      # dict comprehension
print(lengths)
first_letters = {item[0] for item in menu}        # set comprehension
print(first_letters)
words = ["  Yes ", "NO", " maybe  "]
print([w.strip().lower() for w in words])
''',
"ch17/stream.py": r'''# book: trace
def stream_reply(text):
    for word in text.split():
        yield word               # hand back one piece, then pause here

shown = ""
for token in stream_reply("Yes, open till six"):
    shown = shown + token + " "
    print(shown)
''',
"ch17/lazy_sum.py": r'''import sys

squares_list = [n * n for n in range(1_000_000)]      # all million built now
squares_gen = (n * n for n in range(1_000_000))       # built one at a time, when asked
print(sys.getsizeof(squares_list) > 1_000_000, sys.getsizeof(squares_gen) < 1_000)
print(sum(n * n for n in range(1_000_000)))           # no big list needed
''',
"ch17/read_big_jsonl.py": r'''import json

def read_jsonl(lines):
    """Yield one example at a time, so a million-line dataset never fills memory."""
    for line in lines:
        line = line.strip()
        if line:
            yield json.loads(line)

fake_file = ['{"q": "Leave days?", "a": "24"}', "", '{"q": "WFH?", "a": "2"}']
for example in read_jsonl(fake_file):
    print(example["q"], "->", example["a"])
''',
# ---------- ch18 decorators & context managers ----------
"ch18/closure.py": r'''def make_counter():
    count = 0
    def tick():
        nonlocal count            # use the count from the outer function
        count += 1
        return count
    return tick

calls = make_counter()
calls(); calls()
print("calls so far:", calls())
''',
"ch18/timer_decorator.py": r'''import functools
import time

def timer(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        ms = (time.perf_counter() - start) * 1000
        print(f"{fn.__name__} took {ms:.0f} ms")
        return result
    return wrapper

@timer                           # same as: slow_answer = timer(slow_answer)
def slow_answer(q):
    time.sleep(0.2)              # pretend this is a model call
    return f"answer to {q!r}"

print(slow_answer("hi"))
''',
"ch18/tool_registry.py": r'''TOOLS = {}

def tool(description):
    """Register a function as an AI tool, with the description the model will read."""
    def register(fn):
        TOOLS[fn.__name__] = {"fn": fn, "description": description}
        return fn
    return register

@tool("Get today's weather for a city")
def get_weather(city):
    return {"pune": "sunny"}.get(city.lower(), "unknown")

@tool("Add two numbers")
def add(a, b):
    return a + b

for name, t in TOOLS.items():          # this list is what you'd send to the model
    print(f"{name}: {t['description']}")
print(TOOLS["get_weather"]["fn"]("Pune"), TOOLS["add"]["fn"](2, 3))
''',
"ch18/context_manager.py": r'''import time
from contextlib import contextmanager

@contextmanager
def step(name):
    start = time.perf_counter()
    print(f"[start] {name}")
    try:
        yield                            # the body of the with-block runs here
    finally:
        print(f"[end]   {name} ({(time.perf_counter() - start) * 1000:.0f} ms)")

with step("retrieve documents"):
    time.sleep(0.05)
with step("call model"):
    time.sleep(0.1)
''',
# ---------- ch19 type hints & pydantic ----------
"ch19/type_hints.py": r'''def total_cost(tokens: int, price_per_m: float = 0.15) -> float:
    return tokens * price_per_m / 1_000_000

def top_words(text: str, n: int = 3) -> list[str]:
    return sorted(set(text.lower().split()), key=len, reverse=True)[:n]

settings: dict[str, float] = {"temperature": 0.2, "top_p": 0.9}
print(total_cost(1200))
print(top_words("Python makes building AI applications pleasant"))
print(total_cost.__annotations__)
''',
"ch19/hints_dont_check.py": r'''def double(x: int) -> int:
    return x * 2

print(double(21))
print(double("ha"))     # hints are notes for people and tools: Python still runs this
''',
"ch19/pydantic_model.py": r'''from pydantic import BaseModel, Field, ValidationError

class Ticket(BaseModel):
    category: str
    priority: int = Field(ge=1, le=5)        # must be between 1 and 5
    summary: str
    refund: bool = False

good = Ticket.model_validate_json('{"category": "billing", "priority": "2", "summary": "charged twice"}')
print(good)                                  # "2" was converted to the int 2
print(good.model_dump())
try:
    Ticket.model_validate_json('{"category": "billing", "priority": 9}')
except ValidationError as e:
    for err in e.errors():
        print("invalid:", err["loc"][0], "-", err["msg"])
''',
"ch19/schema_for_model.py": r'''import json
from pydantic import BaseModel, Field

class WeatherArgs(BaseModel):
    """Arguments for the get_weather tool."""
    city: str = Field(description="City name, e.g. Pune")
    unit: str = Field(default="celsius", description="celsius or fahrenheit")

# This JSON Schema is exactly what you send to a model as a tool definition
# or a structured-output format (Book 1, Ch 8 and Ch 16).
print(json.dumps(WeatherArgs.model_json_schema(), indent=2))
''',
# ---------- ch20 testing ----------
"ch20/assert_demo.py": r'''def word_count(text):
    return len(text.split())

assert word_count("hello world") == 2
assert word_count("") == 0
assert word_count("  spaced   out  ") == 2
print("all checks passed")
assert word_count("one") == 2, "one word should count as 1, so this check is wrong on purpose"
''',
"ch20/clean.py": r'''def clean_answer(text):
    """Tidy a model reply: trim spaces, drop a leading 'Answer:', collapse blank lines."""
    text = text.strip()
    if text.lower().startswith("answer:"):
        text = text[len("answer:"):].strip()
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    return "\n".join(lines)
''',
"ch20/test_clean.py": r'''# book: no-run
from clean import clean_answer

def test_trims_spaces():
    assert clean_answer("  yes  ") == "yes"

def test_drops_answer_prefix():
    assert clean_answer("Answer: 24 days") == "24 days"

def test_collapses_blank_lines():
    assert clean_answer("a\n\n\nb") == "a\nb"

def test_keeps_inner_text():
    assert clean_answer("Answer: I don't know") == "I don't know"
''',
"ch20/run_tests.py": r'''# book: no-run
import subprocess
import sys

r = subprocess.run([sys.executable, "-m", "pytest", "-q", "test_clean.py"], capture_output=True, text=True)
print(r.stdout.strip().splitlines()[-1])
''',
"ch20/logging_demo.py": r'''import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)-7s %(message)s", stream=__import__("sys").stdout)
log = logging.getLogger("agent")

log.info("asking model, 1200 prompt tokens")
log.warning("reply was not valid JSON, retrying")
log.debug("this detail is hidden at INFO level")
log.error("gave up after 3 attempts")
''',
}
for rel, text in FILES.items():
    p = os.path.join(HERE, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8", newline="\n").write(text)
print(len(FILES), "files")
