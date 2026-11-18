# book: trace
def countdown(n):
    if n == 0:
        return "liftoff"
    print(n)
    return countdown(n - 1)

result = countdown(3)
print(result)
