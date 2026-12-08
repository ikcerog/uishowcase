"""Serve ./dist under /jg-ui-showroom/ (mimics how Spin hosts it).
Usage: python3 scripts/serve.py [dist_dir] [port]"""
import http.server, os, sys
ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'dist'))
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 4173
PREFIX = '/jg-ui-showroom/'
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        path = path.split('?')[0].split('#')[0]
        if path.startswith(PREFIX): path = path[len(PREFIX) - 1:]
        if path == '/': path = '/index.html'
        return os.path.join(ROOT, path.lstrip('/'))
    def log_message(self, *a): pass
print(f'Serving {ROOT} at http://127.0.0.1:{PORT}{PREFIX}')
http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
