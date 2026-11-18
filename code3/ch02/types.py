cups = 3              # int: a whole number
price = 40.5          # float: a number with a decimal point
name = "Haron"        # str: text, inside quotes
is_hot = True         # bool: True or False
nothing = None        # None: "no value yet"
for value in (cups, price, name, is_hot, nothing):
    print(repr(value), "is a", type(value).__name__)
