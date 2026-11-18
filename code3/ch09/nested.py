order = {
    "id": "ORD-77",
    "customer": {"name": "Asha", "city": "Pune"},
    "items": [{"name": "chai", "qty": 2, "price": 40}, {"name": "samosa", "qty": 3, "price": 15}],
}
print(order["customer"]["city"])
total = 0
for item in order["items"]:
    total += item["qty"] * item["price"]
print("total:", total)
