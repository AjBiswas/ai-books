# book: no-run
import time
from concurrent.futures import ThreadPoolExecutor

def slow_download(url):
    time.sleep(0.5)                  # an ordinary (non-async) library that waits on the network
    return f"{url}: done"

urls = [f"https://example.com/page{i}" for i in range(6)]
start = time.perf_counter()
with ThreadPoolExecutor(max_workers=6) as pool:
    for line in pool.map(slow_download, urls):
        print(line)
print(f"6 downloads in {time.perf_counter() - start:.1f} s instead of 3.0 s")
