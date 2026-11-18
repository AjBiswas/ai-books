import sys

squares_list = [n * n for n in range(1_000_000)]      # all million built now
squares_gen = (n * n for n in range(1_000_000))       # built one at a time, when asked
print(sys.getsizeof(squares_list) > 1_000_000, sys.getsizeof(squares_gen) < 1_000)
print(sum(n * n for n in range(1_000_000)))           # no big list needed
