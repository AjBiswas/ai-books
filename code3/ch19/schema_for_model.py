import json
from pydantic import BaseModel, Field

class WeatherArgs(BaseModel):
    """Arguments for the get_weather tool."""
    city: str = Field(description="City name, e.g. Pune")
    unit: str = Field(default="celsius", description="celsius or fahrenheit")

# This JSON Schema is exactly what you send to a model as a tool definition
# or a structured-output format (Book 1, Ch 8 and Ch 16).
print(json.dumps(WeatherArgs.model_json_schema(), indent=2))
