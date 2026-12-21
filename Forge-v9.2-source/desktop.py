# -*- coding: utf-8 -*-
"""Forge native window: local backend + Edge WebView2 frontend."""
import ctypes
import os
import socket
import sys
import threading

if getattr(sys, 'frozen', False):
    # Packaged builds have no console; never let an inherited WebView2 debug
    # flag or a stray print reopen or clutter one.
    os.environ.pop('WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS', None)
    try:
        sys.stdout = open(os.devnull, 'w', encoding='utf-8')
        sys.stderr = open(os.devnull, 'w', encoding='utf-8')
    except Exception:
        pass

import server

APP_NAME = 'Forge'


def message_box(text):
    try:
        ctypes.windll.user32.MessageBoxW(
            0, text, APP_NAME,
            0x00000010 | 0x00001000,  # MB_ICONERROR | MB_TOPMOST
        )
    except Exception:
        pass


def free_port():
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.bind(('127.0.0.1', 0))
    port = sock.getsockname()[1]
    sock.close()
    return port


def start_backend(port):
    server.stop_all_transcodes()
    httpd = server.ThreadingHTTPServer(('127.0.0.1', port), server.Handler)
    httpd.serve_forever()


def on_closed():
    server.stop_all_transcodes()


def main():
    # Do not block startup on a registry guess: production runtimes register in
    # different places across Windows versions. A real failure is reported below.
    port = free_port()
    server.PORT = port
    os.environ['FORGE_PORT'] = str(port)
    os.makedirs(server.CONFIG_DIR, exist_ok=True)
    with open(os.path.join(server.CONFIG_DIR, 'port.txt'), 'w', encoding='utf-8') as handle:
        handle.write(str(port))

    backend = threading.Thread(target=start_backend, args=(port,),
                               name='forge-backend', daemon=True)
    backend.start()

    try:
        import webview
    except Exception as error:
        message_box('تعذّر تحميل نافذة Forge: %s' % error)
        return

    window = webview.create_window(
        APP_NAME,
        'http://127.0.0.1:%d/' % port,
        width=1440,
        height=900,
        min_size=(1100, 720),
        resizable=True,
        frameless=True,
        background_color='#0b0e16',
        confirm_close=False,
        # pywebview injects a window-wide mousedown drag handler for frameless
        # WebView2 windows by default. That makes clicking anywhere (even an
        # empty spot or a dropdown) move the app. Disable it so only our own
        # top-bar drag handler in app.js can move the window.
        easy_drag=False,
    )
    window.events.closed += on_closed
    try:
        webview.start(gui='edgechromium', debug=False)
    except Exception as error:
        message_box(
            'ما قدرت أفتح نافذة WebView2: %s\n'
            'ثبّت Microsoft Edge WebView2 Runtime وأعد المحاولة.' % error
        )


if __name__ == '__main__':
    main()
