# book: no-run
import json
import threading
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):          # a tiny API server, so this runs without internet
    def log_message(self, *a):
        pass
    def reply(self, code, obj):
        data = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(data)
    def do_GET(self):
        if self.path == "/weather?city=pune":
            self.reply(200, {"city": "Pune", "temp_c": 31})
        else:
            self.reply(404, {"error": "unknown city"})
    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        self.reply(200, {"echo": body["text"].upper()})

server = HTTPServer(("127.0.0.1", 8799), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
base = "http://127.0.0.1:8799"

with urllib.request.urlopen(base + "/weather?city=pune") as r:          # GET: ask for data
    print(r.status, json.loads(r.read()))

req = urllib.request.Request(base + "/shout", data=json.dumps({"text": "hello"}).encode(),
                             headers={"Content-Type": "application/json"}, method="POST")
with urllib.request.urlopen(req) as r:                                  # POST: send data
    print(r.status, json.loads(r.read()))

try:
    urllib.request.urlopen(base + "/weather?city=mars")
except urllib.error.HTTPError as e:                                     # errors come back as exceptions
    print(e.code, json.loads(e.read()))
server.shutdown()
