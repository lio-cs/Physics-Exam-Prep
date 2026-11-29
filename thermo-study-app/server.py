"""
Optional zero-dependency local server + Gemini Interactions API (v1) proxy for the EP2 Thermodynamics Study App.

Usage:
  1. Set GEMINI_API_KEY in your environment or in a `.env` file next to this script.
  2. Run: python server.py
  3. Open: http://127.0.0.1:8765/thermo-study-app/index.html

Keeps your Gemini API key strictly on your local machine (never sent to browser storage).
"""
import http.server
import json
import os
import pathlib
import socketserver
import urllib.error
import urllib.parse
import urllib.request

HOST = "127.0.0.1"
PORT = int(os.environ.get("PORT", "8765"))
APP_DIR = pathlib.Path(__file__).resolve().parent
WORKSPACE_ROOT = APP_DIR.parent
GEMINI_URL = "https://generativelanguage.googleapis.com/v1/interactions"


def load_dotenv():
    env_path = APP_DIR / ".env"
    if not env_path.is_file():
        return
    for raw in env_path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        k = k.strip()
        v = v.strip().strip('"').strip("'")
        if k and k not in os.environ:
            os.environ[k] = v


load_dotenv()


class StudyAppHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(WORKSPACE_ROOT), **kwargs)

    def _is_blocked_path(self):
        # Never expose dotfiles (.env, .git, .gitignore, etc.) or secret files over HTTP
        clean = urllib.parse.unquote(self.path.split("?", 1)[0].split("#", 1)[0])
        parts = [p for p in clean.replace("\\", "/").split("/") if p]
        for part in parts:
            low = part.lower()
            if part.startswith(".") or low.endswith((".env", ".pem", ".key")) or ".env." in low:
                return True
        return False

    def do_HEAD(self):
        if self._is_blocked_path():
            self.send_error(403, "Forbidden")
            return
        super().do_HEAD()

    def do_GET(self):
        if self._is_blocked_path():
            self.send_error(403, "Forbidden")
            return
        if self.path == "/api/health":
            has_key = bool(os.environ.get("GEMINI_API_KEY", "").strip())
            body = json.dumps({"ok": True, "has_server_key": has_key, "api": "interactions-v1"}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if self.path in ("/", ""):
            self.send_response(302)
            self.send_header("Location", "/thermo-study-app/index.html")
            self.end_headers()
            return
        super().do_GET()

    def do_POST(self):
        if self.path != "/api/chat":
            self.send_error(404, "Not Found")
            return

        api_key = os.environ.get("GEMINI_API_KEY", "").strip() or (self.headers.get("x-goog-api-key") or "").strip()
        if not api_key:
            self._send_json(400, {"error": {"message": "GEMINI_API_KEY is not set on server.py. Add it to thermo-study-app/.env or enter a key in Settings (⚙)."}})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw_body = self.rfile.read(length)
            req = urllib.request.Request(
                GEMINI_URL,
                data=raw_body,
                method="POST",
                headers={
                    "Content-Type": "application/json",
                    "x-goog-api-key": api_key,
                },
            )
            with urllib.request.urlopen(req, timeout=120) as upstream:
                ctype = upstream.headers.get("Content-Type", "application/json")
                self.send_response(upstream.status)
                self.send_header("Content-Type", ctype)
                self.send_header("Cache-Control", "no-cache")
                self.end_headers()
                if "text/event-stream" in ctype:
                    while True:
                        chunk = upstream.read(512)
                        if not chunk:
                            break
                        self.wfile.write(chunk)
                        self.wfile.flush()
                else:
                    self.wfile.write(upstream.read())
        except urllib.error.HTTPError as e:
            err_body = e.read()
            if api_key:
                err_body = err_body.replace(api_key.encode("utf-8"), b"[REDACTED]")
            self.send_response(e.code)
            self.send_header("Content-Type", e.headers.get("Content-Type", "application/json"))
            self.send_header("Content-Length", str(len(err_body)))
            self.end_headers()
            self.wfile.write(err_body)
        except Exception as e:
            msg = str(e).replace(api_key, "[REDACTED]") if api_key else str(e)
            self._send_json(502, {"error": {"message": f"Proxy error: {msg}"}})

    def _send_json(self, status, obj):
        body = json.dumps(obj).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    has_key = bool(os.environ.get("GEMINI_API_KEY", "").strip())
    print(f"EP2 Thermodynamics Study App running at http://{HOST}:{PORT}/thermo-study-app/index.html")
    print(f"Server GEMINI_API_KEY detected: {'YES (proxy active)' if has_key else 'NO (paste key in Settings or create thermo-study-app/.env)'}")
    with socketserver.ThreadingTCPServer((HOST, PORT), StudyAppHandler) as httpd:
        httpd.allow_reuse_address = True
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
