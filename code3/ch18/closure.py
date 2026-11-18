def make_counter():
    count = 0
    def tick():
        nonlocal count            # use the count from the outer function
        count += 1
        return count
    return tick

calls = make_counter()
calls(); calls()
print("calls so far:", calls())
