def average(numbers):
    return sum(numbers) / len(numbers)

def report(name, numbers):
    print(name, "average:", average(numbers))

report("week 1", [3, 4, 5])
report("week 2", [])          # empty list -> division by zero
# book: full-error
