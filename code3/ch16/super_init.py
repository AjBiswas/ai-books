class Model:
    def __init__(self, name, price_per_m):
        self.name = name
        self.price_per_m = price_per_m

    def cost(self, tokens):
        return tokens * self.price_per_m / 1_000_000

class LocalModel(Model):
    def __init__(self, name):
        super().__init__(name, price_per_m=0.0)   # reuse the parent's setup
        self.runs_on = "your laptop"

cloud = Model("big-cloud-model", 3.0)
local = LocalModel("qwen3:4b")
for m in (cloud, local):
    print(f"{m.name}: 1M tokens cost ${m.cost(1_000_000):.2f}")
print(local.runs_on)
