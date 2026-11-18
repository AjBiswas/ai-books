for i in range(3):            # 0, 1, 2
    print("lap", i)
for n in range(2, 11, 4):     # start 2, stop before 11, step 4
    print(n, end=" ")
print()
for i, word in enumerate(["chai", "samosa", "jalebi"], start=1):
    print(i, word)
