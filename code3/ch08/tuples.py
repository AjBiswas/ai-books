point = (12.97, 77.59)          # (latitude, longitude) of Bengaluru
lat, lon = point                 # unpacking
print(lat, lon)
city = ("Pune", 411001, "MH")
name, pin, state = city
print(f"{name} {pin} ({state})")
def min_max(numbers):
    return min(numbers), max(numbers)    # a function can return a tuple
low, high = min_max([7, 2, 9, 4])
print(low, high)
