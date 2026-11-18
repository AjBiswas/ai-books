import csv
from pathlib import Path

path = Path("orders.csv")
path.write_text("id,city,amount\nORD-1,Pune,1899\nORD-2,Delhi,640\nORD-3,Pune,2100\n", encoding="utf-8")
with open(path, newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))           # each row becomes a dict
print(rows[0])
pune = sum(int(r["amount"]) for r in rows if r["city"] == "Pune")
print("Pune total:", pune)
path.unlink()
