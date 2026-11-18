from dataclasses import dataclass, field

@dataclass
class Message:
    role: str
    content: str
    tokens: int = 0

@dataclass
class Chat:
    model: str
    messages: list = field(default_factory=list)

m = Message("user", "Is the shop open?", tokens=6)
print(m)                                  # a readable repr for free
print(m == Message("user", "Is the shop open?", 6))   # and == compares fields
chat = Chat("qwen3:4b")
chat.messages.append(m)
print(chat)
