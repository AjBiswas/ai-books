budget = 500
spent = 420
print(spent < budget)                    # True
print(spent >= budget)                   # False
print(spent == 420, spent != 420)        # True False
is_vip = True
has_coupon = False
print(is_vip and has_coupon)             # both? False
print(is_vip or has_coupon)              # at least one? True
print(not has_coupon)                    # flip it: True
print(18 <= 25 < 60)                     # chained comparison: True
for value in (0, 7, "", "hi", [], [1], None):
    print(repr(value), "->", bool(value))   # empty or zero counts as False
