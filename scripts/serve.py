#!/usr/bin/env python3
"""Self-contained PACK ATTACK player. Loopback by default; --preview exposes
only the public game, never the authoring tree, references, Git or reviews."""
import argparse
import http.server
import mimetypes
from pathlib import Path
import socketserver
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ('assets/art/', 'assets/audio/', 'assets/fonts/', 'assets/models/', 'assets/textures/', 'runtime/', 'styles/')
for ext, mime in [('.glb', 'model/gltf-binary'), ('.ttf', 'font/ttf'), ('.mp3', 'audio/mpeg'), ('.js', 'application/javascript'), ('.webp', 'image/webp')]:
    mimetypes.add_type(mime, ext)

class PackAttackHandler(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_head(self):
        if self.server.preview:
            rel = unquote(urlsplit(self.path).path).lstrip('/') or 'index.html'
            parts = Path(rel).parts
            if any(p.startswith('.') for p in parts) or not (rel == 'index.html' or rel.startswith(PUBLIC)) or not (ROOT/rel).resolve().is_relative_to(ROOT) or not (ROOT/rel).is_file():
                self.send_error(404)
                return None
        return super().send_head()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        self.send_header('X-Content-Type-Options', 'nosniff')
        super().end_headers()

    def handle(self):
        try:
            super().handle()
        except (BrokenPipeError, ConnectionResetError):
            pass

class PlayerServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 128

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('port', nargs='?', type=int, default=8080)
    parser.add_argument('--preview', action='store_true')
    args = parser.parse_args()
    host = '0.0.0.0' if args.preview else '127.0.0.1'
    with PlayerServer((host, args.port), PackAttackHandler) as httpd:
        httpd.preview = args.preview
        print(f'PACK ATTACK — http://{host}:{args.port}', flush=True)
        httpd.serve_forever()
