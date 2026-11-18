def factorial(n):
    if n <= 1:               # base case: stop here
        return 1
    return n * factorial(n - 1)

for n in range(1, 7):
    print(n, factorial(n))
