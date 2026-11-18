import time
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
