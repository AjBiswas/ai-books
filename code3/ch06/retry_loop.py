# book: trace
attempt = 0
ok = False
while not ok and attempt < 5:
    attempt = attempt + 1
    ok = attempt == 3        # pretend the API answers on the 3rd try
    print("attempt", attempt, "ok" if ok else "failed")
print("done after", attempt, "attempts")
