#!/usr/bin/env python3
"""Serve the checked-out player. Loopback by default; --preview exposes only
public game files. --exposition adds the current review, not the worktree."""
import argparse
import base64
import errno
import gzip
import io
from functools import lru_cache
import hashlib
import http.server
import json
import mimetypes
from pathlib import Path
import re
import socketserver
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ('assets/art/', 'assets/audio/', 'assets/fonts/', 'assets/models/', 'assets/textures/', 'runtime/', 'styles/')
BUNDLE = 'runtime/pack-attack.bundle.js'
for ext, mime in [('.glb', 'model/gltf-binary'), ('.ttf', 'font/ttf'), ('.mp3', 'audio/mpeg'), ('.js', 'application/javascript'), ('.webp', 'image/webp')]:
    mimetypes.add_type(mime, ext)


def verify_release(root):
    release = json.loads((root / 'runtime/build.json').read_text(encoding='utf-8'))
    files = release['files']
    if not isinstance(files, dict) or release['bundlePath'] != BUNDLE or not all(k in files for k in ('index.html', BUNDLE)):
        raise ValueError('invalid build manifest')
    for name, expected in files.items():
        file = (root / name).resolve()
        if root not in file.parents or not file.is_file():
            raise ValueError(f'fichier absent : {name}')
        if hashlib.sha256(file.read_bytes()).hexdigest() != expected:
            raise ValueError(f'empreinte incorrecte : {name}')
    digest = files[BUNDLE]
    sri = base64.b64encode(bytes.fromhex(digest)).decode('ascii')
    entry = (root / 'index.html').read_text(encoding='utf-8')
    if f'src="./{BUNDLE}?v={digest[:16]}" integrity="sha256-{sri}"' not in entry:
        raise ValueError('index.html ne désigne pas le bundle vérifié')
    return release


@lru_cache(maxsize=40)
def packed_body(path, digest):
    # Only on demand; PNG/WebP/MP3 and review media are already compressed.
    # Bound by the small signed set, no cache files in the player's checkout.
    return gzip.compress(path.read_bytes(), compresslevel=2, mtime=0)


def accepts_gzip(header):
    for field in header.lower().split(','):
        name, *options = field.strip().split(';')
        if name != 'gzip':
            continue
        try:
            return all(float(opt.strip()[2:]) > 0 for opt in options if opt.strip().startswith('q='))
        except ValueError:
            return False
    return False


class PackAttackHandler(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_review_movie(self, file):
        # Desktop video controls seek with single byte ranges. Without a 206
        # Chromium/Safari can play sequentially but may clamp a chapter to 0.
        # Only the local review uses this; player assets keep their normal GET.
        try:
            src = file.open('rb')
        except OSError:
            self.send_error(404)
            return None
        try:
            size = src.seek(0, 2)
            src.seek(0)
            match = re.fullmatch(r'bytes=(\d{0,20})-(\d{0,20})', self.headers.get('Range', '').strip())
            start, end = 0, size - 1
            partial = bool(match and any(match.groups()))
            if partial:
                first, last = match.groups()
                start = int(first) if first else max(0, size - int(last))
                if first and last:
                    end = min(end, int(last))
                if start > end:
                    self.send_response(416)
                    self.send_header('Content-Range', f'bytes */{size}')
                    self.send_header('Content-Length', '0')
                    self.end_headers()
                    src.close()
                    return None
                src.seek(start)
                self.range_remaining = end - start + 1
            self.send_response(206 if partial else 200)
            self.send_header('Content-Type', 'audio/mp4' if file.suffix == '.m4a' else 'video/mp4')
            self.send_header('Accept-Ranges', 'bytes')
            if partial:
                self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
            self.send_header('Content-Length', str(end - start + 1))
            self.end_headers()
            return src
        except BaseException:
            src.close()
            raise

    def copyfile(self, src, out):
        if self.range_remaining is None:
            return super().copyfile(src, out)
        while self.range_remaining:
            chunk = src.read(min(self.range_remaining, 64 * 1024))
            if not chunk:
                break
            out.write(chunk)
            self.range_remaining -= len(chunk)

    def list_directory(self, path):
        if self.server.exposition:
            self.send_error(404)
            return None
        return super().list_directory(path)

    def send_head(self):
        self.asset_etag, self.vary_encoding = None, False
        self.range_remaining = None  # reset on every request of a keep-alive connection
        if self.server.preview:
            rel = unquote(urlsplit(self.path).path).lstrip('/') or 'index.html'
            parts = Path(rel).parts
            if any(p.startswith('.') for p in parts) or not (rel == 'index.html' or rel.startswith(PUBLIC)) or not (ROOT/rel).resolve().is_relative_to(ROOT) or not (ROOT/rel).is_file():
                self.send_error(404)
                return None
        if self.server.exposition:
            # Public screening from an unmodified checkout. Keep the desktop
            # default local, do not publish .git, references or arbitrary docs.
            p = Path(self.translate_path(self.path)).resolve()
            target = p / 'index.html' if p.is_dir() else p
            if target.resolve() not in self.server.screening_files:
                self.send_error(404)
                return None
        # Old editions used the very same URL with no-cache + Last-Modified.
        # An old validator must NOT yield a 304 based on checkout mtimes, even
        # for the entry document. no-store alone cannot fix that first request.
        if 'If-Modified-Since' in self.headers:
            del self.headers['If-Modified-Since']
        if not self.server.preview and urlsplit(self.path).path.endswith(('.mp4', '.m4a')):
            file = Path(self.translate_path(self.path)).resolve()
            if file.is_relative_to(ROOT / 'review') and file.is_file():
                return self.send_review_movie(file)
        file = Path(self.translate_path(self.path)).resolve()
        rel = file.relative_to(ROOT).as_posix() if file.is_relative_to(ROOT) else ''
        digest = self.server.release['files'].get(rel)
        if digest and rel.startswith(('assets/', 'styles/', 'runtime/')):
            packed = file.suffix in ('.glb', '.bin', '.js', '.css')
            zipped = packed and accepts_gzip(self.headers.get('Accept-Encoding', ''))
            etag = '"' + digest + ('-gzip' if zipped else '') + '"'
            if self.headers.get('If-None-Match') == etag:
                self.send_response(304)
                self.send_header('ETag', etag)
                if packed: self.send_header('Vary', 'Accept-Encoding')
                self.end_headers()
                return None
            if zipped:
                data = packed_body(file, digest)
                self.send_response(200)
                self.send_header('Content-Type', self.guess_type(str(file)))
                self.send_header('Content-Encoding', 'gzip')
                self.send_header('Content-Length', str(len(data)))
                self.send_header('ETag', etag)
                self.send_header('Vary', 'Accept-Encoding')
                self.end_headers()
                return io.BytesIO(data)
            self.asset_etag = etag
            self.vary_encoding = packed
        return super().send_head()

    def end_headers(self):
        # Keep entrypoints out of storage. For large data allow the browser to
        # buffer/reuse the body in-page (including Three.js streamed GLBs).
        # Revalidation still gets the actual bytes, never an mtime-only 304.
        path = urlsplit(getattr(self, 'path', '')).path
        policy = 'no-cache' if path.startswith(('/assets/', '/styles/')) else 'no-store'
        if getattr(self, "asset_etag", None): self.send_header("ETag", self.asset_etag)
        if getattr(self, "vary_encoding", False): self.send_header("Vary", "Accept-Encoding")
        self.send_header('Cache-Control', policy)
        self.send_header('X-Pack-Source', self.server.release['sourceRevision'])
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
    public = parser.add_mutually_exclusive_group()
    public.add_argument('--preview', action='store_true', help='Aperçu public du jeu uniquement.')
    public.add_argument('--exposition', action='store_true', help='Aperçu public du jeu et du dossier de l’édition courante.')
    parser.add_argument('--verify-only', action='store_true', help='Vérifier la publication sans ouvrir de port.')
    args = parser.parse_args()
    try:
        release = verify_release(ROOT)
    except (KeyError, TypeError, ValueError, OSError) as exc:
        raise SystemExit(f'Publication incohérente dans {ROOT} : {exc}. Vérifiez le Pull GitHub Desktop ou recompilez vos sources locales.') from exc
    stamp = f"PRODUCTION {release['production']} · source {release['sourceRevision'][:8]} · bundle {release['files'][BUNDLE][:16]}"
    if args.verify_only:
        print(f"{stamp} — {len(release['files'])} fichiers vérifiés dans {ROOT}")
        raise SystemExit(0)
    host = '0.0.0.0' if (args.preview or args.exposition) else '127.0.0.1'
    try:
        httpd = PlayerServer((host, args.port), PackAttackHandler)
    except OSError as exc:
        if exc.errno == errno.EADDRINUSE:
            raise SystemExit(f'Port {args.port} déjà utilisé : ce serveur n’a pas démarré. Arrêtez l’ancien serveur ou choisissez un autre port et ouvrez sa nouvelle adresse.') from exc
        raise
    with httpd:
        httpd.preview = args.preview
        httpd.exposition = args.exposition
        if args.exposition:
            label = 'production' + release['production']
            gallery = ROOT / 'review' / label
            exports = {'.html', '.css', '.js', '.jpg', '.jpeg', '.webp', '.png', '.mp4', '.m4a', '.json', '.jsonl', '.tsv', '.txt', '.md'}
            httpd.screening_files = {ROOT / k for k in release['files']}
            httpd.screening_files.update(p for p in gallery.rglob('*') if p.is_file() and p.suffix in exports
                                         and not any(k.startswith('.') for k in p.relative_to(gallery).parts))
            httpd.screening_files.update(ROOT / k for k in ('runtime/build.json', 'README.md',
                                        f'blender/{label}/README.md', f'scripts/{label}/README.md', 'docs/ASSET_MANIFEST_AND_LICENSES.md'))
        httpd.release = release
        print(f'PACK ATTACK — http://{host}:{args.port}/ — {stamp}\nDossier : {ROOT}', flush=True)
        httpd.serve_forever()
