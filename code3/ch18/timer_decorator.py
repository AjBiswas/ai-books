import functools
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
