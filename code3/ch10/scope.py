# book: trace
total = 100
def add_tax(amount):
    total = amount * 1.18     # a NEW local name, not the outer total
    return total

with_tax = add_tax(50)
print(with_tax, total)
