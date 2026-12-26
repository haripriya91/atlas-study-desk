"""Disposable local teaching API, not a production server."""
import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import psycopg


def database_ready():
    host = os.getenv("DB_HOST")
    if not host:
        return True
    try:
        with psycopg.connect(
            host=host, port=os.getenv("DB_PORT", "5432"),
            dbname=os.getenv("DB_NAME", "atlas"),
            user=os.getenv("DB_USER", "atlas"),
            password=os.getenv("DB_PASSWORD", "atlas-local-only"),
            connect_timeout=3,
        ) as conn:
            return conn.execute("SELECT 1").fetchone() == (1,)
    except psycopg.Error as error:
        print("Database check failed:", error, flush=True)
        return False


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/healthz":
            status, data = 200, {"alive": True}
        elif self.path == "/readyz":
            ready = database_ready()
            status, data = (200 if ready else 503), {"ready": ready}
        elif self.path == "/":
            status, data = 200, {"service": "atlas-lab-api"}
        else:
            status, data = 404, {"error": "Not found"}
        data["version"] = os.environ.get("APP_VERSION", "v1")
        payload = json.dumps(data).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)


if __name__ == "__main__":
    ThreadingHTTPServer(("0.0.0.0", 8000), Handler).serve_forever()
