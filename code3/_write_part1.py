"""One-off helper: writes the Part I example files (chapters 1-6). Safe to re-run."""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = {
"ch01/hello.py": r'''print("Hello, I am Haron!")
print("I can do sums:", 2 + 3)
''',
"ch01/recipe.py": r'''# book: trace
# Python reads your program from top to bottom, one line at a time,
# exactly like following a recipe.
print("1. Boil water")
print("2. Add tea leaves")
print("3. Add milk and sugar")
print("4. Pour into a cup")
''',
"ch01/first_prompt.py": r'''# A prompt is just text. Python is how AI engineers build it.
name = "Asha"
question = "What is the weather in Pune?"
prompt = "You are a helpful assistant. The user " + name + " asks: " + question
print(prompt)
print("Characters in the prompt:", len(prompt))
''',
"ch01/typo.py": r'''# Python is case-sensitive: print is not the same as Print.
Print("Hello")
''',
"ch02/types.py": r'''cups = 3              # int: a whole number
price = 40.5          # float: a number with a decimal point
name = "Haron"        # str: text, inside quotes
is_hot = True         # bool: True or False
nothing = None        # None: "no value yet"
for value in (cups, price, name, is_hot, nothing):
    print(repr(value), "is a", type(value).__name__)
''',
"ch02/convert.py": r'''typed = "5"                 # whatever a user types arrives as text
print(typed * 3)            # text repeated: 555
number = int(typed)         # turn text into a whole number
print(number * 3)           # real maths: 15
print(float("2.5") + 1)     # 3.5
print(str(42) + " cups")    # numbers back to text
print(round(3.14159, 2))    # 3.14
''',
"ch02/swap.py": r'''# book: trace
left = "chai"
right = "coffee"
left, right = right, left     # swap in one line
print(left, right)
a = b = 0                     # two names, same value
a = a + 1
print(a, b)
''',
"ch02/type_error.py": r'''cups = 3
print("I want " + cups + " cups")   # text + number: Python refuses to guess
''',
"ch03/indexing.py": r'''name = "HARON"
print(name[0])      # first letter: H
print(name[4])      # fifth letter: N
print(name[-1])     # last letter: N
print(name[1:4])    # letters 1, 2, 3: ARO
print(name[:2])     # from the start up to 2: HA
print(name[::-1])   # reversed: NORAH
print(len(name))    # 5 letters
''',
"ch03/methods.py": r'''reply = "   Yes, the store opens at 10 AM.   "
clean = reply.strip()                    # remove spaces at both ends
print(repr(clean))
print(clean.upper())
print(clean.lower())
print(clean.replace("10 AM", "11 AM"))
print(clean.startswith("Yes"))
words = clean.split()                    # cut into a list of words
print(words)
print("-".join(words))                   # glue a list back together
print("store" in clean, "closed" in clean)
''',
"ch03/fstrings.py": r'''user = "Ravi"
city = "Mumbai"
temp = 31.456
print(f"Hello {user}! It is {temp:.1f} degrees in {city}.")
print(f"{user.upper()} has {len(user)} letters")
print(f"Total for 3 cups: {3 * 40} rupees")
''',
"ch03/prompt_template.py": r'''TEMPLATE = """You are a support assistant for {shop}.
Answer in {language}, in at most {limit} words.
Customer: {question}"""

prompt = TEMPLATE.format(shop="Acme", language="Hinglish", limit=40,
                         question="Mera order kab aayega?")
print(prompt)
print("---")
answer = "  I don't know.  "
if "don't know" in answer.lower():
    print("The model admitted it doesn't know: send the question to a human.")
''',
"ch04/operators.py": r'''print(7 + 2, 7 - 2, 7 * 2)   # 9 5 14
print(7 / 2)                 # 3.5  (true division always gives a float)
print(7 // 2)                # 3    (floor division: how many whole times)
print(7 % 2)                 # 1    (remainder: what's left over)
print(2 ** 10)               # 1024 (power)
print(2 + 3 * 4)             # 14   (* before +)
print((2 + 3) * 4)           # 20   (brackets first)
print(0.1 + 0.2)             # floats are very close, not exact
print(round(0.1 + 0.2, 2))   # 0.3
''',
"ch04/token_cost.py": r'''# book: trace
input_tokens = 1200
output_tokens = 300
price_in = 0.15 / 1_000_000      # dollars per input token
price_out = 0.60 / 1_000_000     # dollars per output token
cost = input_tokens * price_in + output_tokens * price_out
monthly = cost * 50_000          # 50,000 requests a month
print(f"one request: ${cost:.6f}")
print(f"per month:   ${monthly:.2f}")
''',
"ch04/logic.py": r'''budget = 500
spent = 420
print(spent < budget)                    # True
print(spent >= budget)                   # False
print(spent == 420, spent != 420)        # True False
is_vip = True
has_coupon = False
print(is_vip and has_coupon)             # both? False
print(is_vip or has_coupon)              # at least one? True
print(not has_coupon)                    # flip it: True
print(18 <= 25 < 60)                     # chained comparison: True
for value in (0, 7, "", "hi", [], [1], None):
    print(repr(value), "->", bool(value))   # empty or zero counts as False
''',
"ch05/chai.py": r'''# book: trace
temperature = 34
if temperature > 30:
    drink = "cold coffee"
elif temperature > 20:
    drink = "chai"
else:
    drink = "hot chocolate"
print("Today's drink:", drink)
''',
"ch05/router.py": r'''# Send each question to the cheapest model that can handle it.
def pick_model(question):
    words = len(question.split())
    if "code" in question.lower() or "sql" in question.lower():
        return "big-coding-model"
    elif words > 40:
        return "large-model"
    else:
        return "small-fast-model"

for q in ["hi", "Write SQL to find late orders", "Explain " + "why " * 50]:
    print(f"{q[:30]!r:34} -> {pick_model(q)}")
''',
"ch05/match_cmd.py": r'''for command in ["/help", "/clear", "/model qwen3", "hello"]:
    match command.split():
        case ["/help"]:
            print("Commands: /help, /clear, /model NAME")
        case ["/clear"]:
            print("Conversation cleared")
        case ["/model", name]:
            print("Switching model to", name)
        case _:
            print("Sending to the model:", command)
''',
"ch05/indent_error.py": r'''temperature = 34
if temperature > 30:
print("Hot day!")
''',
"ch06/for_loop.py": r'''# book: trace
orders = [120, 80, 250]
total = 0
for amount in orders:
    total = total + amount
print("Total:", total)
''',
"ch06/range_loop.py": r'''for i in range(3):            # 0, 1, 2
    print("lap", i)
for n in range(2, 11, 4):     # start 2, stop before 11, step 4
    print(n, end=" ")
print()
for i, word in enumerate(["chai", "samosa", "jalebi"], start=1):
    print(i, word)
''',
"ch06/retry_loop.py": r'''# book: trace
attempt = 0
ok = False
while not ok and attempt < 5:
    attempt = attempt + 1
    ok = attempt == 3        # pretend the API answers on the 3rd try
    print("attempt", attempt, "ok" if ok else "failed")
print("done after", attempt, "attempts")
''',
"ch06/agent_loop.py": r'''# The shape of every AI agent: think, act, check, repeat, with a step limit.
plan = ["search flights", "pick cheapest", "book it", "DONE", "never reached"]
for step, action in enumerate(plan, start=1):
    if action == "DONE":
        print(f"step {step}: model says it's finished -> stop")
        break
    if step > 10:
        print("step limit reached -> stop")
        break
    print(f"step {step}: run tool '{action}'")
''',
"ch06/continue_skip.py": r'''messages = ["hello", "", "need refund", "   ", "thanks"]
for m in messages:
    if not m.strip():
        continue            # skip empty messages, go to the next one
    print("process:", m)
''',
}
for rel, text in FILES.items():
    p = os.path.join(HERE, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8", newline="\n").write(text)
print(len(FILES), "files")
