import json

# What a weather API might send back: JSON text. Parse it, then pick out what you need.
raw = '{"city": "Pune", "now": {"temp_c": 31.4, "sky": "sunny"}, "next_hours": [30, 29, 27]}'
data = json.loads(raw)
print(f"{data['city']}: {data['now']['temp_c']}°C, {data['now']['sky']}")
print("coolest in the next hours:", min(data["next_hours"]))
print("status codes to know: 200 OK, 400 bad request, 401 bad key, 404 not found, 429 slow down, 500 server error")
