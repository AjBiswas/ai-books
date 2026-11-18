class BudgetExceeded(Exception):
    """Raised when a request would go over the spending limit."""

def charge(spent, cost, limit=100):
    if spent + cost > limit:
        raise BudgetExceeded(f"{spent} + {cost} is over the limit of {limit}")
    return spent + cost

spent = 0
for cost in [30, 40, 50]:
    try:
        spent = charge(spent, cost)
        print("ok, spent", spent)
    except BudgetExceeded as e:
        print("stopped:", e)
