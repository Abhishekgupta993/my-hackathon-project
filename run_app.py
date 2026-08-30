# AnnapurnaSetu - 1-Click Local Runner (run_app.py)
# Command: python run_app.py

import http.server
import socketserver
import webbrowser
import os

PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

print("=" * 60)
print("🌾 AnnapurnaSetu (अन्नपूर्णा सेतु) Web Prototype Starting...")
print(f"📍 Local Server URL: http://localhost:{PORT}")
print("🌾 Opening default browser automatically...")
print("=" * 60)

try:
    webbrowser.open(f"http://localhost:{PORT}")
except Exception:
    pass

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n🛑 Server stopped.")
