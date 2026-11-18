# book: trace
class Agent:
    def __init__(self, name, model):
        self.name = name
        self.model = model
        self.history = []

    def ask(self, question):
        self.history.append(question)
        return f"[{self.model}] {self.name} got: {question}"

support = Agent("support-bot", "small-model")
reply = support.ask("Where is my order?")
print(reply)
print(len(support.history))
