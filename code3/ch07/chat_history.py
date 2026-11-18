# A chat app keeps the conversation as a list of messages, oldest first.
history = []
history.append("user: Hi!")
history.append("assistant: Hello, how can I help?")
history.append("user: Is the shop open on Sunday?")
print(len(history), "messages")
recent = history[-2:]                 # only the last 2 fit our small budget
for line in recent:
    print(line)
