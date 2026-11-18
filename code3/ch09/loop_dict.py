stock = {"chai": 120, "coffee": 35, "lassi": 0}
for item, qty in stock.items():
    status = "out of stock" if qty == 0 else f"{qty} left"
    print(f"{item:7} {status}")
print(list(stock.keys()))
print(sum(stock.values()))
print("chai" in stock, "juice" in stock)
