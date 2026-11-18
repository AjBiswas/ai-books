class Counter:
    def __init__(self):
        self.count = 0

    def tick(self, by=1):
        self.count += by
        return self.count

tokens_in = Counter()
tokens_out = Counter()
tokens_in.tick(1200)
tokens_out.tick(300)
tokens_in.tick(800)
print(tokens_in.count, tokens_out.count)     # each object keeps its own data
print(type(tokens_in).__name__, isinstance(tokens_in, Counter))
