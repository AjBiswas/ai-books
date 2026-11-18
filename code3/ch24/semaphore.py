import asyncio
import time

limit = asyncio.Semaphore(2)                      # at most 2 requests in flight (respect rate limits)

async def call(i):
    async with limit:
        print(f"  start {i} at {time.perf_counter() - t0:.1f}s")
        await asyncio.sleep(1)
        return i * i

async def main():
    results = await asyncio.gather(*(call(i) for i in range(5)))
    print(results, f"total {time.perf_counter() - t0:.1f}s")

t0 = time.perf_counter()
asyncio.run(main())
