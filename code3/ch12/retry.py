import random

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
