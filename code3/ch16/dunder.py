class Conversation:
    def __init__(self):
        self.messages = []

    def add(self, role, content):
        self.messages.append({"role": role, "content": content})
        return self                     # returning self lets calls chain

    def __len__(self):                  # makes len(convo) work
        return len(self.messages)

    def __repr__(self):                 # how the object prints
        return f"Conversation({len(self)} messages)"

    def __iter__(self):                 # makes "for m in convo" work
        return iter(self.messages)

convo = Conversation().add("user", "Hi").add("assistant", "Hello!")
print(convo, len(convo))
for m in convo:
    print(m["role"], "->", m["content"])
