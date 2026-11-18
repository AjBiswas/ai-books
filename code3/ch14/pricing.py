"""A tiny module of our own: anything defined here can be imported elsewhere."""
GST = 0.18

def with_gst(amount):
    return round(amount * (1 + GST), 2)

if __name__ == "__main__":          # runs only when this file is started directly
    print("pricing.py self-test:", with_gst(100))
