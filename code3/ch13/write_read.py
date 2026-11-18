from pathlib import Path

notes = Path("notes.txt")
notes.write_text("chai 40\ncoffee 60\nlassi 50\n", encoding="utf-8")

with open(notes, encoding="utf-8") as f:       # 'with' closes the file for you
    for line in f:
        item, price = line.split()
        print(f"{item:>7}: {int(price)} rupees")

with open(notes, "a", encoding="utf-8") as f:  # "a" = append to the end
    f.write("samosa 15\n")
print(notes.read_text(encoding="utf-8").splitlines())
print(notes.exists(), notes.suffix, notes.stat().st_size, "bytes")
notes.unlink()                                  # delete the file
