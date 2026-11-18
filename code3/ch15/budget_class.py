class Budget:
    """Tracks spending for one team and refuses to go over the limit."""

    def __init__(self, team, limit_inr):
        self.team = team
        self.limit = limit_inr
        self.spent = 0.0

    def can_spend(self, amount):
        return self.spent + amount <= self.limit

    def spend(self, amount):
        if not self.can_spend(amount):
            raise ValueError(f"{self.team}: {amount} would exceed the {self.limit} limit")
        self.spent += amount

    def remaining(self):
        return self.limit - self.spent

b = Budget("marketing", 500)
for cost in [120, 200, 150, 90]:
    try:
        b.spend(cost)
        print(f"spent {cost:>3}, remaining {b.remaining():.0f}")
    except ValueError as e:
        print("refused:", e)
