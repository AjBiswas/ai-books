# book: no-run
import pricing                       # finds pricing.py in the same folder
from pricing import with_gst, GST

print(pricing.with_gst(250))
print(with_gst(40), "GST rate", GST)
