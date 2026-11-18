# The shape of every AI agent: think, act, check, repeat, with a step limit.
plan = ["search flights", "pick cheapest", "book it", "DONE", "never reached"]
for step, action in enumerate(plan, start=1):
    if action == "DONE":
        print(f"step {step}: model says it's finished -> stop")
        break
    if step > 10:
        print("step limit reached -> stop")
        break
    print(f"step {step}: run tool '{action}'")
