import time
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
