import numpy as np

prices = np.array([40, 60, 50, 15])
print(prices * 1.18)                 # maths on every item at once: no loop
print(prices.sum(), prices.mean(), prices.max())
print(prices[prices > 30])           # keep only the items where the condition is true
grid = np.array([[1, 2, 3], [4, 5, 6]])
print(grid.shape)                    # 2 rows, 3 columns
print(grid.T)                        # swap rows and columns
print(grid.sum(axis=0), grid.sum(axis=1))   # down the columns, across the rows
