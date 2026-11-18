from pydantic import BaseModel, Field, ValidationError

class Ticket(BaseModel):
    category: str
    priority: int = Field(ge=1, le=5)        # must be between 1 and 5
    summary: str
    refund: bool = False

good = Ticket.model_validate_json('{"category": "billing", "priority": "2", "summary": "charged twice"}')
print(good)                                  # "2" was converted to the int 2
print(good.model_dump())
try:
    Ticket.model_validate_json('{"category": "billing", "priority": 9}')
except ValidationError as e:
    for err in e.errors():
        print("invalid:", err["loc"][0], "-", err["msg"])
