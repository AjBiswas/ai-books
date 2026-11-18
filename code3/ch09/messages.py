# This is EXACTLY the shape every chat model API expects.
messages = [
    {"role": "system", "content": "You are a helpful assistant for Acme."},
    {"role": "user", "content": "Is the shop open on Sunday?"},
]
reply = {"role": "assistant", "content": "Yes, 10 AM to 6 PM."}
messages.append(reply)
for m in messages:
    print(f"{m['role']:>9}: {m['content']}")
print("words sent so far:", sum(len(m["content"].split()) for m in messages))
