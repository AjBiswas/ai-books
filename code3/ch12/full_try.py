import json

raw_replies = ['{"answer": "yes"}', 'Sure! {"answer": "no"', '{"answer": "maybe"}']
for raw in raw_replies:
    try:
        data = json.loads(raw)
    except json.JSONDecodeError as e:
        print("bad JSON from the model:", e.msg)
    else:
        print("parsed:", data["answer"])      # runs only if no error happened
    finally:
        print("  (checked one reply)")         # runs every time
