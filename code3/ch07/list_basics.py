# book: trace
menu = ["chai", "coffee", "lassi"]
menu.append("samosa")        # add to the end
menu.insert(1, "green tea")  # add at position 1
menu.remove("coffee")        # take out by value
first = menu[0]
count = len(menu)
print(menu, first, count)
