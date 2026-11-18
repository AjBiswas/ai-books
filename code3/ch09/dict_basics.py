# book: trace
prices = {"chai": 40, "coffee": 60}
prices["lassi"] = 50          # add a new key
prices["chai"] = 45           # change a value
cost = prices["coffee"]
missing = prices.get("juice", 0)   # safe lookup with a default
print(prices, cost, missing)
