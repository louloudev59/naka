from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
ROOT = Path(__file__).resolve().parents[1] / "tizen"
API_ORIGIN = "https://naka.cx"
FORWARD_HEADERS = (
    "accept",
    "authorization",
    "content-type",
    "x-naka-app",
    "x-profile-id",
)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        # Pas de cache en développement : toujours servir la dernière version
        if not self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store, must-revalidate")
            self.send_header("Pragma", "no-cache")
            self.send_header("Expires", "0")
        super().end_headers()

    def do_POST(self):
        self.proxy_api()

    def do_GET(self):
        if self.path.startswith("/api/"):
            self.proxy_api()
        else:
            super().do_GET()

    def do_DELETE(self):
        self.proxy_api()

    def do_PUT(self):
        self.proxy_api()

    def do_PATCH(self):
        self.proxy_api()

    def proxy_api(self):
        if not self.path.startswith("/api/"):
            self.send_error(404)
            return

        length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(length) if length else None
        headers = {
            name: self.headers[name]
            for name in FORWARD_HEADERS
            if self.headers.get(name)
        }
        headers["User-Agent"] = "Mozilla/5.0 (Linux; Tizen 5.5) AppleWebKit/537.36"

        request = Request(
            API_ORIGIN + self.path,
            data=body,
            headers=headers,
            method=self.command,
        )

        try:
            with urlopen(request, timeout=20) as response:
                status = response.status
                content_type = response.headers.get("Content-Type", "application/json")
                data = response.read()
        except HTTPError as error:
            status = error.code
            content_type = error.headers.get("Content-Type", "application/json")
            data = error.read()
        except URLError as error:
            self.send_error(502, "API proxy unavailable")
            return

        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", 8080), Handler)
    print("Naka Tizen development server: http://0.0.0.0:8080")
    server.serve_forever()
