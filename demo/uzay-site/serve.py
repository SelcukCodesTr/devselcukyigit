"""KEŞİF uzay-site statik sunucusu — Cache-Control: no-store.

python -m http.server'ın sezgisel önbellek tuzağına (değişen js/css'in
heuristic cache'ten bayat gelmesi) karşı: her yanıt no-store.
Kullanım: python serve.py [port]   (varsayılan 8823)
"""
import functools
import http.server
import os
import sys


class NoStoreHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8823
    directory = os.path.dirname(os.path.abspath(__file__))
    handler = functools.partial(NoStoreHandler, directory=directory)
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), handler)
    print(f'KEŞİF uzay-site: http://127.0.0.1:{port}/ (no-store)')
    srv.serve_forever()