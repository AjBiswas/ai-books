# Send each question to the cheapest model that can handle it.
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
