# To an AI agent, a "tool" is just a Python function plus a description.
def get_weather(city):
    fake = {"pune": "sunny, 31°C", "delhi": "hazy, 24°C"}
    return fake.get(city.lower(), "unknown city")

def add(a, b):
    return a + b

TOOLS = {"get_weather": get_weather, "add": add}   # name -> function

# Pretend the model replied with this tool request:
request = {"tool": "get_weather", "args": {"city": "Pune"}}
fn = TOOLS[request["tool"]]
print(fn(**request["args"]))
print(TOOLS["add"](2, 3))
