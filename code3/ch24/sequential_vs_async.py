import asyncio
import time

async def fake_model_call(question, seconds):
    await asyncio.sleep(seconds)                 # waiting for the network: the CPU is free
    return f"answer to {question!r}"

async def main():
    questions = [("q1", 1.0), ("q2", 1.0), ("q3", 1.0)]
    start = time.perf_counter()
    for q, s in questions:
        await fake_model_call(q, s)              # one after another
    print(f"one at a time: {time.perf_counter() - start:.1f} s")

    start = time.perf_counter()
    answers = await asyncio.gather(*(fake_model_call(q, s) for q, s in questions))   # all at once
    print(f"all together:  {time.perf_counter() - start:.1f} s")
    print(answers)

asyncio.run(main())
