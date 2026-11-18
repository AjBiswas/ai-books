messages = ["hello", "", "need refund", "   ", "thanks"]
for m in messages:
    if not m.strip():
        continue            # skip empty messages, go to the next one
    print("process:", m)
