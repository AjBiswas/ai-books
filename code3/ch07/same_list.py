# book: trace
a = [1, 2, 3]
b = a            # b is a second label on the SAME list
b.append(4)
c = a.copy()     # c is a new, separate list
c.append(5)
print(a, b, c)
