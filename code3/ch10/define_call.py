# book: trace
def chai_bill(cups, price=40):
    total = cups * price
    return total

asha = chai_bill(3)
ravi = chai_bill(2, price=45)
print(asha, ravi)
