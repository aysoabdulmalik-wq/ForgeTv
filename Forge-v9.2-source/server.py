# -*- coding: utf-8 -*-
"""Forge - local desktop app backend. Stdlib only, no third-party packages."""
import base64
import ctypes
import glob
import ipaddress
import json
import socket
import os
import re
import shutil
import subprocess
import sys
import threading
import time
import urllib.parse
import uuid
import urllib.request
from ctypes import wintypes
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

UA = 'Mozilla/5.0'
ROOT = os.path.dirname(os.path.abspath(__file__))
BUNDLE = getattr(sys, '_MEIPASS', ROOT)
WEB = os.path.join(BUNDLE, 'web')
APP_NAME = 'Forge'
APPDATA = os.environ.get('APPDATA') or os.path.expanduser('~')
CONFIG_DIR = os.path.join(APPDATA, APP_NAME)
LEGACY_DIR = os.path.join(APPDATA, 'NovaTV')
LEGACY_CONFIG = os.path.join(LEGACY_DIR, 'config.json')
# In the packaged EXE, runtime files go to the user profile instead of Program Files.
DATA = os.path.join(CONFIG_DIR, 'data') if getattr(sys, 'frozen', False) \
    else os.path.join(ROOT, 'data')
CACHE = os.path.join(DATA, 'cache')
HLS_DIR = os.path.join(DATA, 'hls')
DOWNLOAD_DIR = os.path.join(DATA, 'downloads')
CONFIG_PATH = os.path.join(CONFIG_DIR, 'config.json')
EMPTY_CONFIG = {'base': '', 'username': '', 'password': ''}
PORT = 8731
THEME_IDS = ('forge', 'ember', 'aurora', 'rose', 'gold', 'mono')
TRANSPARENCY_IDS = ('off', 'light', 'glass', 'clear')
SPEED_IDS = (0.75, 1, 1.25, 1.5, 2)
SEEK_STEP_IDS = (10, 30)
BUFFER_MODE_IDS = ('smooth', 'balanced', 'fast')
TRACK_PREF_IDS = ('auto', 'ara', 'eng')
SUBTITLE_PREF_IDS = ('off', 'auto', 'ara', 'eng')
NAV_GROUP_IDS = ('browse', 'account')
PICTURE_PRESET_IDS = ('original', 'sharp', 'cinema', 'vivid', 'night', 'custom')
UPSCALE_IDS = ('off', 'lite', 'full')


def clamp_setting(value, low, high, fallback):
    try:
        number = float(value)
    except (TypeError, ValueError):
        return fallback
    if number != number:  # NaN
        return fallback
    return round(max(low, min(high, number)), 3)
LIBRARY_TAB_IDS = ('all', 'mylist', 'continue', 'history', 'downloads')


def normalise_shell_settings(settings):
    """Keep shell and player state valid across restarts and corrupt files."""
    if not isinstance(settings.get('sidebarCollapsed'), bool):
        settings['sidebarCollapsed'] = False
    groups = settings.get('navGroups')
    if not isinstance(groups, dict):
        groups = {}
    settings['navGroups'] = {
        key: bool(groups.get(key, True)) for key in NAV_GROUP_IDS
    }
    if settings.get('libraryTab') not in LIBRARY_TAB_IDS:
        settings['libraryTab'] = 'all'
    # Player volume accepts Harbour-style boost up to 200%. Anything outside
    # that range (or a corrupted value) falls back to a safe 100%.
    try:
        volume = float(settings.get('volume', 1))
    except (TypeError, ValueError):
        volume = 1.0
    if not (0 <= volume <= 2):
        volume = 1.0
    settings['volume'] = round(volume, 3)
    if not isinstance(settings.get('muted'), bool):
        settings['muted'] = False
    if not isinstance(settings.get('autoNext'), bool):
        settings['autoNext'] = True
    try:
        speed = float(settings.get('defaultSpeed', 1))
    except (TypeError, ValueError):
        speed = 1.0
    settings['defaultSpeed'] = speed if speed in SPEED_IDS else 1.0
    try:
        step = int(settings.get('seekStep', 10))
    except (TypeError, ValueError):
        step = 10
    settings['seekStep'] = step if step in SEEK_STEP_IDS else 10
    for key in ('autoResume', 'showRemaining'):
        if not isinstance(settings.get(key), bool):
            settings[key] = key == 'autoResume'
    if settings.get('bufferMode') not in BUFFER_MODE_IDS:
        settings['bufferMode'] = 'balanced'
    if settings.get('preferredAudio') not in TRACK_PREF_IDS:
        settings['preferredAudio'] = 'auto'
    if settings.get('preferredSubtitle') not in SUBTITLE_PREF_IDS:
        settings['preferredSubtitle'] = 'off'
    picture = settings.get('picture')
    if not isinstance(picture, dict):
        picture = {}
    settings['picture'] = {
        'preset': picture.get('preset') if picture.get('preset') in PICTURE_PRESET_IDS else 'original',
        'brightness': clamp_setting(picture.get('brightness'), 0.6, 1.4, 1.0),
        'contrast': clamp_setting(picture.get('contrast'), 0.6, 1.4, 1.0),
        'saturation': clamp_setting(picture.get('saturation'), 0, 2, 1.0),
        'sharpness': clamp_setting(picture.get('sharpness'), 0, 0.6, 0.0),
    }
    if settings.get('upscaleMode') not in UPSCALE_IDS:
        settings['upscaleMode'] = 'off'
    return settings


def _dpapi_available():
    return os.name == 'nt'


def _dpapi_protect(text):
    text = str(text or '')
    if not text or not _dpapi_available():
        return text
    try:
        class _BLOB(ctypes.Structure):
            _fields_ = [('cbData', wintypes.DWORD),
                        ('pbData', ctypes.POINTER(ctypes.c_byte))]
        payload = text.encode('utf-8')
        in_blob = _BLOB()
        in_blob.cbData = len(payload)
        in_blob.pbData = ctypes.cast(ctypes.create_string_buffer(payload),
                                     ctypes.POINTER(ctypes.c_byte))
        out_blob = _BLOB()
        ok = ctypes.windll.crypt32.CryptProtectData(
            ctypes.byref(in_blob), None, None, None, None, 0,
            ctypes.byref(out_blob))
        if not ok:
            return text
        size = out_blob.cbData
        encrypted = bytes(ctypes.cast(out_blob.pbData,
                                     ctypes.POINTER(ctypes.c_byte * size)).contents)
        ctypes.windll.kernel32.LocalFree(out_blob.pbData)
        return 'dpapi:' + base64.b64encode(encrypted).decode('ascii')
    except Exception:
        return text


def _dpapi_unprotect(stored):
    if not isinstance(stored, str) or not stored.startswith('dpapi:'):
        return stored
    try:
        class _BLOB(ctypes.Structure):
            _fields_ = [('cbData', wintypes.DWORD),
                        ('pbData', ctypes.POINTER(ctypes.c_byte))]
        encrypted = base64.b64decode(stored[6:], validate=True)
        in_blob = _BLOB()
        in_blob.cbData = len(encrypted)
        in_blob.pbData = ctypes.cast(ctypes.create_string_buffer(encrypted),
                                     ctypes.POINTER(ctypes.c_byte))
        out_blob = _BLOB()
        ok = ctypes.windll.crypt32.CryptUnprotectData(
            ctypes.byref(in_blob), None, None, None, None, 0,
            ctypes.byref(out_blob))
        if not ok:
            return ''
        size = out_blob.cbData
        decrypted = bytes(ctypes.cast(out_blob.pbData,
                                     ctypes.POINTER(ctypes.c_byte * size)).contents)
        ctypes.windll.kernel32.LocalFree(out_blob.pbData)
        return decrypted.decode('utf-8')
    except Exception:
        return ''
PLACEHOLDER_IMAGE = (
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="480">'
    '<rect width="100%" height="100%" fill="#10121f"/>'
    '<path d="M160 168 L196 232 L160 308 L124 232 Z" fill="#2b3a7a"/>'
    '<path d="M160 196 L180 232 L160 272 L140 232 Z" fill="#3050f0"/>'
    '</svg>'
).encode('utf-8')

for folder in (DATA, CACHE, HLS_DIR, DOWNLOAD_DIR, CONFIG_DIR):
    os.makedirs(folder, exist_ok=True)

_cache_lock = threading.Lock()
_network_lock = threading.Lock()
_json_lock = threading.RLock()
_transcode_lock = threading.RLock()
_transcodes = {}
_download_lock = threading.RLock()
_download_cancel = {}
_download_procs = {}
_download_executor = ThreadPoolExecutor(max_workers=2, thread_name_prefix='forge-dl')


class ConfigError(Exception):
    """Raised when the user has not entered their own provider account yet."""


def api(action, **kwargs):
    base, username, password = require_config()
    params = {'username': username, 'password': password, 'action': action}
    params.update(kwargs)
    url = base + '/player_api.php?' + urllib.parse.urlencode(params)
    request = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(request, timeout=90) as response:
        return json.loads(response.read().decode('utf-8', 'replace'))


def cached(name, action, ttl=24 * 3600, **kwargs):
    path = os.path.join(CACHE, name + '.json')
    try:
        if time.time() - os.path.getmtime(path) < ttl:
            with open(path, 'r', encoding='utf-8') as handle:
                return json.load(handle)
    except Exception:
        pass
    with _network_lock:
        try:
            if time.time() - os.path.getmtime(path) < ttl:
                with open(path, 'r', encoding='utf-8') as handle:
                    return json.load(handle)
        except Exception:
            pass
        result = api(action, **kwargs)
        temp = '%s.%s.tmp' % (path, uuid.uuid4().hex)
        with open(temp, 'w', encoding='utf-8') as handle:
            json.dump(result, handle, ensure_ascii=False)
        os.replace(temp, path)
        return result


def json_file(name, default):
    path = os.path.join(DATA, name)
    try:
        with open(path, 'r', encoding='utf-8') as handle:
            return json.load(handle)
    except Exception:
        return default


def save_json(name, value):
    """Atomic, race-safe write: a unique temp file per caller prevents corruption."""
    path = os.path.join(DATA, name)
    temp = '%s.%s.tmp' % (path, uuid.uuid4().hex)
    with _json_lock:
        with open(temp, 'w', encoding='utf-8') as handle:
            json.dump(value, handle, ensure_ascii=False)
        os.replace(temp, path)


def load_config():
    """Provider account is per Windows user. Migrate an old NovaTV account once."""
    with _json_lock:
        migrated = False
        try:
            with open(CONFIG_PATH, 'r', encoding='utf-8') as handle:
                value = json.load(handle)
        except Exception:
            value = {}
            try:
                with open(LEGACY_CONFIG, 'r', encoding='utf-8') as handle:
                    legacy = json.load(handle)
                if any(str(legacy.get(key) or '') for key in EMPTY_CONFIG):
                    value = legacy
                    migrated = True
            except Exception:
                pass
        config = {key: str(_dpapi_unprotect(value.get(key) or '') or '') for key in EMPTY_CONFIG}
        already_encrypted = (not _dpapi_available()) or all(
            isinstance(value.get(key), str) and str(value.get(key) or '').startswith('dpapi:')
            for key in EMPTY_CONFIG)
        needs_rewrite = migrated or (_dpapi_available() and not already_encrypted)
        if needs_rewrite:
            _write_config(config)
        return config


def _write_config(value):
    config = {}
    for key in EMPTY_CONFIG:
        text = str(value.get(key) or '').strip()
        if key == 'base':
            text = text.rstrip('/')
        config[key] = _dpapi_protect(text) if _dpapi_available() else text
    os.makedirs(CONFIG_DIR, exist_ok=True)
    temp = '%s.%s.tmp' % (CONFIG_PATH, uuid.uuid4().hex)
    with open(temp, 'w', encoding='utf-8') as handle:
        json.dump(config, handle, ensure_ascii=False)
    os.replace(temp, CONFIG_PATH)
    return {key: _dpapi_unprotect(config[key]) for key in EMPTY_CONFIG}


def save_config(value):
    with _json_lock:
        return _write_config(value)


def credentials():
    config = load_config()
    return config['base'], config['username'], config['password']


def is_configured():
    base, username, password = credentials()
    return bool(base and username and password)


def require_config():
    if not is_configured():
        raise ConfigError('أدخل رابط المزوّد واسم المستخدم وكلمة المرور من الإعدادات أولاً')
    return credentials()


def clear_provider_cache():
    for name in os.listdir(CACHE):
        if name.endswith('.json'):
            try:
                os.remove(os.path.join(CACHE, name))
            except OSError:
                pass
    try:
        os.remove(os.path.join(DATA, 'calendar.json'))
    except OSError:
        pass


def catalog():
    series = cached('series', 'get_series')
    movies = cached('movies', 'get_vod_streams')
    live = cached('live', 'get_live_streams')
    return {
        'series': series or [],
        'movies': movies or [],
        'live': live or [],
        'series_categories': cached('series_categories', 'get_series_categories') or [],
        'movie_categories': cached('movie_categories', 'get_vod_categories') or [],
        'live_categories': cached('live_categories', 'get_live_categories') or [],
    }


def series_info(sid):
    result = cached('series_' + str(sid), 'get_series_info', ttl=12 * 3600,
                    series_id=str(sid)) or {}
    # Some providers nest the metadata under "info"; flatten it for the UI.
    details = result.get('info') if isinstance(result.get('info'), dict) else {}
    merged = dict(details)
    merged['episodes'] = result.get('episodes') or {}
    merged['seasons'] = result.get('seasons') or []
    return merged


def series_info_parallel(sid):
    """Same result as series_info(), but safe to call from a worker pool."""
    path = os.path.join(CACHE, 'series_' + str(sid) + '.json')
    try:
        if time.time() - os.path.getmtime(path) < 12 * 3600:
            with open(path, 'r', encoding='utf-8') as handle:
                result = json.load(handle)
                details = result.get('info') if isinstance(result.get('info'), dict) else {}
                merged = dict(details)
                merged['episodes'] = result.get('episodes') or {}
                merged['seasons'] = result.get('seasons') or []
                return merged
    except (OSError, ValueError):
        pass
    result = api('get_series_info', series_id=str(sid)) or {}
    temp = path + '.tmp'
    with open(temp, 'w', encoding='utf-8') as handle:
        json.dump(result, handle, ensure_ascii=False)
    os.replace(temp, path)
    details = result.get('info') if isinstance(result.get('info'), dict) else {}
    merged = dict(details)
    merged['episodes'] = result.get('episodes') or {}
    merged['seasons'] = result.get('seasons') or []
    return merged


def movie_info(mid):
    result = cached('movie_' + str(mid), 'get_vod_info', ttl=12 * 3600,
                    vod_id=str(mid)) or {}
    details = result.get('info') if isinstance(result.get('info'), dict) else {}
    merged = dict(details)
    merged['movie_data'] = result.get('movie_data') or {}
    return merged


def _date_of(value):
    """Return YYYY-MM-DD from an Xtream epoch string or an ISO date."""
    raw = str(value or '').strip()
    if not raw:
        return ''
    if raw.isdigit():
        stamp = int(raw)
        if stamp > 10 ** 11:
            stamp //= 1000
        try:
            return datetime.fromtimestamp(stamp, timezone.utc).date().isoformat()
        except (ValueError, OSError, OverflowError):
            return ''
    try:
        return datetime.strptime(raw[:10], '%Y-%m-%d').date().isoformat()
    except ValueError:
        return ''


def calendar_events():
    """Build a small, cached schedule from provider metadata.

    The provider has no EPG. Episode ``added`` values are used as "added to
    provider" dates and are labelled as such in the UI.
    """
    path = os.path.join(DATA, 'calendar.json')
    try:
        if time.time() - os.path.getmtime(path) < 6 * 3600:
            with open(path, 'r', encoding='utf-8') as handle:
                return json.load(handle)
    except (OSError, ValueError):
        pass

    cat = catalog()
    series_by_id = {str(s.get('series_id')): s for s in cat['series']}
    priority = []
    for fav in json_file('favourites.json', {}).values():
        if str(fav.get('kind')) == 'series' and fav.get('id'):
            priority.append(str(fav['id']))
    for rec in json_file('progress.json', {}).values():
        if rec.get('sid'):
            priority.append(str(rec['sid']))
    recent = sorted(cat['series'],
                    key=lambda s: int(s.get('last_modified') or 0), reverse=True)
    selected = []
    for sid in priority + [str(s.get('series_id')) for s in recent[:80]]:
        if sid in series_by_id and sid not in selected:
            selected.append(sid)
    if not selected and cat['series']:
        selected = [str(cat['series'][0]['series_id'])]

    now = datetime.now(timezone.utc).date().isoformat()
    events = {}

    def collect(sid):
        found = []
        item = series_by_id.get(sid) or {}
        try:
            info = series_info_parallel(sid)
        except Exception:
            info = {}
        release = _date_of(item.get('releaseDate'))
        if release:
            found.append({
                'date': release, 'kind': 'series', 'id': sid,
                'title': item.get('name') or '', 'subtitle': 'releaseDate',
                'cover': item.get('cover') or '',
            })
        for season, eps in (info.get('episodes') or {}).items():
            if not isinstance(eps, list):
                continue
            for ep in eps[:20]:
                day = _date_of(ep.get('added'))
                if not day:
                    continue
                num = ep.get('episode_num') or '?'
                found.append({
                    'date': day, 'kind': 'series', 'id': sid,
                    'title': item.get('name') or '',
                    'subtitle': 'S%02d E%02d' % (int(season or 0), int(num or 0)),
                    'cover': item.get('cover') or '',
                })
        return found

    with ThreadPoolExecutor(max_workers=12) as pool:
        futures = [pool.submit(collect, sid) for sid in selected]
        for future in as_completed(futures):
            try:
                for event in future.result():
                    events[(event['date'], event['kind'], event['id'], event['subtitle'])] = event
            except Exception:
                pass

    movies = sorted(cat['movies'],
                    key=lambda m: int(m.get('added') or 0), reverse=True)[:160]
    for movie in movies:
        mid = str(movie.get('stream_id') or '')
        day = _date_of(movie.get('releaseDate')) or _date_of(movie.get('added'))
        if not day:
            continue
        subtitle = 'releaseDate' if _date_of(movie.get('releaseDate')) else 'added'
        events[(day, 'movie', mid, subtitle)] = {
            'date': day, 'kind': 'movie', 'id': mid,
            'title': movie.get('name') or '', 'subtitle': subtitle,
            'cover': movie.get('cover') or '',
        }

    result = {
        'generated': now,
        'events': sorted(events.values(), key=lambda e: (e['date'], e['title']), reverse=True),
    }
    save_json('calendar.json', result)
    return result


def potplayer_exe():
    candidates = [
        os.path.join(os.environ.get('LOCALAPPDATA', ''), 'PotPlayer', 'PotPlayer64.exe'),
        os.path.join(os.environ.get('LOCALAPPDATA', ''), 'PotPlayer', 'PotPlayer.exe'),
        r'C:\Program Files\DAUM\PotPlayer\PotPlayer64.exe',
        r'C:\Program Files\DAUM\PotPlayer\PotPlayer.exe',
        r'C:\Program Files (x86)\DAUM\PotPlayer\PotPlayer.exe',
    ]
    for candidate in candidates:
        if candidate and os.path.isfile(candidate):
            return candidate
    for name in ('PotPlayer64.exe', 'PotPlayer.exe', 'PotPlayerMini64.exe'):
        for directory in (os.environ.get('PATH', '') or '').split(os.pathsep):
            candidate = os.path.join(directory, name)
            if os.path.isfile(candidate):
                return candidate
    return None


def no_window_flags():
    """Keep bundled ffmpeg from opening a visible console window on Windows."""
    return getattr(subprocess, 'CREATE_NO_WINDOW', 0) if os.name == 'nt' else 0


def _is_private_address(value):
    try:
        ip = ipaddress.ip_address(value)
    except ValueError:
        return False
    return (ip.is_private or ip.is_loopback or ip.is_link_local
            or ip.is_reserved or ip.is_multicast or ip.is_unspecified)


def is_safe_public_url(url):
    """Block SSRF to localhost/private networks through image and segment proxies."""
    parsed = urllib.parse.urlparse(url or '')
    if parsed.scheme not in ('http', 'https'):
        return False
    host = parsed.hostname
    if not host:
        return False
    if host.lower() in ('localhost', 'localhost.localdomain'):
        return False
    try:
        addresses = socket.getaddrinfo(host, None)
    except socket.gaierror:
        return False
    if not addresses:
        return False
    for info in addresses:
        address = info[4][0]
        if _is_private_address(address):
            return False
    return True


class _SafeRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        if not is_safe_public_url(newurl):
            raise urllib.error.URLError('unsafe redirect target')
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def ffmpeg_exe():
    """Find the ffmpeg binary bundled inside the EXE, never rely on a system install."""
    bases = [getattr(sys, '_MEIPASS', ''), os.path.dirname(sys.executable), ROOT]
    for base in bases:
        if not base:
            continue
        for pattern in ('ffmpeg.exe', 'ffmpeg', 'imageio_ffmpeg/binaries/ffmpeg*.exe'):
            for candidate in glob.glob(os.path.join(base, pattern)):
                if os.path.isfile(candidate):
                    return candidate
    try:
        import imageio_ffmpeg
        path = imageio_ffmpeg.get_ffmpeg_exe()
        if path and os.path.isfile(path):
            return path
    except Exception:
        pass
    return None


_duration_cache = {}
_duration_lock = threading.Lock()


def probe_duration(path):
    """Read the provider file header once to learn the real episode length.

    The HLS playlist produced during remuxing only knows the seconds generated
    so far, so the browser cannot seek to minute 20 without this number.
    """
    path = provider_path(path)
    with _duration_lock:
        if path in _duration_cache:
            return _duration_cache[path]
    binary = ffmpeg_exe()
    if not binary:
        return 0
    base, _, _ = credentials()
    command = [binary, '-hide_banner', '-i', base + path]
    text = ''
    try:
        result = subprocess.run(
            command, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE,
            text=True, errors='replace', timeout=15,
            creationflags=no_window_flags())
        text = result.stderr or ''
    except Exception:
        pass
    match = re.search(r'Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)', text)
    seconds = 0
    if match:
        seconds = (int(match.group(1)) * 3600 + int(match.group(2)) * 60
                   + float(match.group(3)))
    with _duration_lock:
        _duration_cache[path] = seconds
    return seconds


def start_transcode(path, start=0):
    """Remux a provider MKV/AVI file into a local HLS playlist using ffmpeg."""
    path = provider_path(path)
    # A new playback always replaces any leftover remux from a previous episode.
    # Skip the slow orphan scan here; startup/config changes already do that.
    stop_all_transcodes(cleanup=False)
    binary = ffmpeg_exe()
    if not binary:
        return {'error': 'ffmpeg مفقود من الملف — نزّل Forge.exe كاملاً من الرابط الرسمي'}
    token = uuid.uuid4().hex[:12]
    folder = os.path.join(HLS_DIR, token)
    os.makedirs(folder, exist_ok=True)
    playlist = os.path.join(folder, 'index.m3u8')
    command = [binary, '-hide_banner', '-loglevel', 'error', '-user_agent', UA,
               '-probesize', '1048576', '-analyzeduration', '2000000', '-fflags', '+genpts']
    if start and start > 1:
        command += ['-ss', str(int(start))]
    command += [
        '-i', credentials()[0] + path, '-c', 'copy', '-f', 'hls', '-hls_time', '1',
        '-hls_list_size', '0', '-hls_segment_filename',
        os.path.join(folder, 'seg%d.ts'), playlist,
    ]
    log_path = os.path.join(DATA, 'ffmpeg.log')
    try:
        with open(log_path, 'wb') as log:
            process = subprocess.Popen(command, stdout=subprocess.DEVNULL, stderr=log,
                                       creationflags=no_window_flags())
    except Exception as error:
        shutil.rmtree(folder, ignore_errors=True)
        return {'error': str(error)}
    time.sleep(0.35)
    if process.poll() is not None:
        detail = ''
        try:
            with open(log_path, 'r', encoding='utf-8', errors='replace') as log:
                lines = [line.strip() for line in log if line.strip()]
                detail = lines[-1] if lines else ''
        except OSError:
            pass
        shutil.rmtree(folder, ignore_errors=True)
        return {'error': ('تعذّر فتح الحلقة من المزوّد' + (': ' + detail if detail else ''))}
    # Return immediately. The HLS endpoint waits for the first playable bytes,
    # so the UI can attach and start muted playback without a second click.
    with _transcode_lock:
        _transcodes[token] = {'proc': process, 'folder': folder, 'path': path,
                              'ts': time.time()}
        while len(_transcodes) > 4:
            oldest = min(_transcodes, key=lambda k: _transcodes[k]['ts'])
            stop_transcode(oldest)
    return {'ok': True, 'token': token, 'url': '/api/hls/%s/index.m3u8' % token}


def stop_transcode(token):
    with _transcode_lock:
        entry = _transcodes.pop(token, None)
    if not entry:
        return
    proc = entry['proc']
    if proc.poll() is None:
        try:
            proc.terminate()
            proc.wait(timeout=3)
        except Exception:
            try:
                proc.kill()
            except Exception:
                pass
    try:
        import shutil
        shutil.rmtree(entry['folder'], ignore_errors=True)
    except Exception:
        pass


def kill_orphan_transcodes():
    """No shell helpers: never spawn PowerShell or any console window.

    Every ffmpeg process we own is tracked in _transcodes and terminated by
    stop_transcode(); a crashed parent leaves at most a short-lived orphan,
    which is preferable to flashing a console on every app close.
    """
    return 0


def stop_all_transcodes(cleanup=True):
    with _transcode_lock:
        tokens = list(_transcodes)
    for token in tokens:
        stop_transcode(token)
    return len(tokens) + (kill_orphan_transcodes() if cleanup else 0)


def episode_url(episode):
    ext = episode.get('container_extension') or 'mkv'
    base, username, password = credentials()
    return '%s/series/%s/%s/%s.%s|User-Agent=%s' % (
        base, username, password, episode.get('id'), ext, UA)


def movie_url(movie):
    ext = movie.get('container_extension') or 'mp4'
    base, username, password = credentials()
    return '%s/movie/%s/%s/%s.%s|User-Agent=%s' % (
        base, username, password, movie.get('stream_id'), ext, UA)


def live_url(channel):
    base, username, password = credentials()
    return '%s/live/%s/%s/%s.m3u8' % (
        base, username, password, channel.get('stream_id'))


def raw_url(url):
    return (url or '').split('|')[0]


def unwrap_image_url(url):
    """Resolve provider image.php wrappers (including double encoding)."""
    value = (url or '').strip()
    for _ in range(4):
        lower = value.lower()
        if 'image.php?url=' not in lower:
            break
        query = value.split('?', 1)[1]
        inner = urllib.parse.parse_qs(query).get('url', [''])[0]
        if not inner or inner == value:
            break
        value = inner
    return value


def provider_path(path):
    """Accept privacy-safe /series/id.mkv keys and rebuild the provider URL."""
    path = raw_url(path)
    parts = path.strip('/').split('/')
    if len(parts) == 2 and parts[0] in ('series', 'movie', 'live'):
        _, username, password = require_config()
        return '/%s/%s/%s/%s' % (parts[0], username, password, parts[1])
    return path


# ---------- downloads (local files only, no admin rights) ----------
class DownloadCancelled(Exception):
    pass


def safe_filename(value):
    text = re.sub(r'[<>:"/\\|?*\x00-\x1f]', '', str(value or 'download'))
    return re.sub(r'\s+', ' ', text).strip(' .')[:110] or 'download'


def save_downloads(jobs=None):
    if jobs is None:
        with _download_lock:
            jobs = list(_downloads.values())
    clean = [{k: v for k, v in job.items() if not k.startswith('_')} for job in jobs]
    save_json('downloads.json', clean)


def load_downloads():
    jobs = json_file('downloads.json', [])
    if not isinstance(jobs, list):
        jobs = []
    changed = False
    for job in jobs:
        if job.get('status') in ('queued', 'downloading'):
            job['status'] = 'error'
            job['error'] = 'Interrupted by restart'
            changed = True
    if changed:
        save_downloads(jobs)
    return {job['id']: job for job in jobs if job.get('id')}


_downloads = load_downloads()


def public_download(job):
    return {k: v for k, v in job.items() if not k.startswith('_')}


def update_download(job_id, **changes):
    with _download_lock:
        job = _downloads.get(job_id)
        if not job:
            return
        job.update(changes)
        now = time.time()
        terminal = job.get('status') in ('done', 'error', 'cancelled')
        if terminal or now - float(job.get('_saved') or 0) > 1.2:
            job['_saved'] = now
            save_downloads()


def resolve_download(data):
    require_config()
    kind = data.get('kind')
    if kind == 'series':
        sid = str(data.get('sid') or '')
        eid = str(data.get('eid') or '')
        info = series_info(sid)
        episodes = []
        for eps in (info.get('episodes') or {}).values():
            episodes.extend(eps)
        ep = next((x for x in episodes if str(x.get('id')) == eid), None)
        if not ep:
            raise ValueError('Episode not found in the provider library')
        season = ep.get('season') or 1
        number = ep.get('episode_num') or 0
        subtitle = 'S%02d E%02d' % (int(season), int(number))
        raw_title = str(ep.get('title') or '').strip()
        if raw_title and not re.match(r'^\s*(?:S)?\d{1,2}\s*[.\-_ ]\s*E?\d{1,3}\s*$', raw_title, re.I):
            subtitle += ' · ' + raw_title
        details = ep.get('info') if isinstance(ep.get('info'), dict) else {}
        try:
            duration = float(details.get('duration_secs') or details.get('duration') or 0)
        except (TypeError, ValueError):
            duration = 0
        return {
            'kind': 'series', 'sid': sid, 'eid': eid,
            'title': info.get('name') or 'Series', 'subtitle': subtitle,
            'url': raw_url(episode_url(ep)),
            'ext': ep.get('container_extension') or 'mkv',
            'duration': duration,
            'icon': details.get('movie_image') or info.get('cover') or '',
        }
    if kind == 'movie':
        mid = str(data.get('mid') or '')
        movie = next((m for m in catalog().get('movies', [])
                      if str(m.get('stream_id')) == mid), None)
        if not movie:
            raise ValueError('Movie not found in the provider library')
        try:
            info = movie_info(mid)
        except Exception:
            info = {}
        try:
            duration = float(info.get('duration_secs') or info.get('duration') or 0)
        except (TypeError, ValueError):
            duration = 0
        return {
            'kind': 'movie', 'mid': mid,
            'title': movie.get('name') or 'Movie', 'subtitle': t_movie_subtitle(movie, info),
            'url': raw_url(movie_url(movie)), 'ext': 'mp4',
            'duration': duration,
            'icon': movie.get('stream_icon') or info.get('cover') or '',
        }
    raise ValueError('Unsupported download type')


def t_movie_subtitle(movie, info):
    data = info.get('movie_data') if isinstance(info.get('movie_data'), dict) else {}
    raw = (info.get('releaseDate') or info.get('release_date')
           or data.get('releaseDate') or data.get('release_date')
           or movie.get('releaseDate') or movie.get('release_date') or '')
    return str(raw).split('-')[0]


def start_download(data):
    source = resolve_download(data)
    job_id = uuid.uuid4().hex[:12]
    label = source['title'] + (' - ' + source['subtitle'] if source.get('subtitle') else '')
    name = safe_filename(label)
    # Always save as MP4 so downloaded files play directly in the built-in player.
    final = os.path.join(DOWNLOAD_DIR, job_id + '-' + name + '.mp4')
    job = {
        'id': job_id, 'kind': source['kind'], 'title': source['title'],
        'subtitle': source['subtitle'], 'icon': source['icon'],
        'sid': source.get('sid', ''), 'eid': source.get('eid', ''),
        'mid': source.get('mid', ''),
        'status': 'queued', 'progress': 0, 'bytes': 0, 'total': 0, 'speed': 0,
        'file': final, 'filename': os.path.basename(final), 'error': '',
        'duration': source['duration'], 'added': time.time(), '_saved': 0,
    }
    with _download_lock:
        _downloads[job_id] = job
        save_downloads()
    _download_executor.submit(_run_download, job_id, source)
    return public_download(job)


def _run_download(job_id, source):
    event = threading.Event()
    with _download_lock:
        _download_cancel[job_id] = event
    part = source_file = None
    try:
        update_download(job_id, status='downloading', error='')
        with _download_lock:
            job = _downloads.get(job_id) or {}
        source_file = job.get('file')
        part = source_file + '.part'
        _download_ffmpeg(job_id, source['url'], part, source_file, event, source['duration'])
        if event.is_set():
            raise DownloadCancelled()
        update_download(job_id, status='done', progress=100, speed=0, error='')
    except DownloadCancelled:
        update_download(job_id, status='cancelled', speed=0)
    except Exception as error:
        update_download(job_id, status='error', speed=0, error=str(error))
    finally:
        if part and os.path.exists(part):
            try:
                os.remove(part)
            except OSError:
                pass
        with _download_lock:
            _download_cancel.pop(job_id, None)
            _download_procs.pop(job_id, None)
            save_downloads()


def _download_ffmpeg(job_id, url, part, final, event, duration):
    command = [ffmpeg_exe(), '-hide_banner', '-loglevel', 'error', '-user_agent', UA,
               '-i', url, '-c', 'copy', '-bsf:a', 'aac_adtstoasc', '-f', 'mp4',
               '-progress', 'pipe:1', '-nostats', '-y', part]
    process = subprocess.Popen(command, stdout=subprocess.PIPE,
                               stderr=subprocess.DEVNULL, text=True, bufsize=1,
                               creationflags=no_window_flags())
    with _download_lock:
        _download_procs[job_id] = process
    progress = 0
    last_time = time.time()
    last_bytes = 0
    for line in process.stdout:
        if event.is_set():
            break
        line = line.strip()
        if (line.startswith('out_time_us=') or line.startswith('out_time_ms=')) and duration > 0:
            try:
                seconds = float(line.split('=', 1)[1]) / 1000000.0
                progress = min(99, int(100 * seconds / duration))
            except (TypeError, ValueError):
                pass
        try:
            size = os.path.getsize(part) if os.path.exists(part) else 0
        except OSError:
            size = 0
        now = time.time()
        if now - last_time >= 0.8:
            speed = (size - last_bytes) / (now - last_time)
            update_download(job_id, progress=progress, bytes=size,
                            speed=speed, status='downloading')
            last_time, last_bytes = now, size
    process.wait()
    if event.is_set():
        raise DownloadCancelled()
    if process.returncode != 0:
        raise RuntimeError('ffmpeg could not save this stream (code %s)' % process.returncode)
    try:
        size = os.path.getsize(part)
    except OSError:
        size = 0
    os.replace(part, final)
    update_download(job_id, bytes=size, total=size)


def cancel_download(job_id):
    event = _download_cancel.get(job_id)
    if event:
        event.set()
    process = _download_procs.get(job_id)
    if process and process.poll() is None:
        try:
            process.terminate()
            process.wait(timeout=3)
        except Exception:
            try:
                process.kill()
            except Exception:
                pass
    with _download_lock:
        job = _downloads.get(job_id)
        if job and job.get('status') not in ('done', 'error', 'cancelled'):
            job['status'] = 'cancelled'
            job['speed'] = 0
            save_downloads()
        part = (job or {}).get('file', '') + '.part'
    try:
        if os.path.exists(part):
            os.remove(part)
    except OSError:
        pass
    return {'ok': True}


def remove_download(job_id):
    cancel_download(job_id)
    with _download_lock:
        job = _downloads.pop(job_id, None)
        save_downloads()
    if job:
        for path in (job.get('file'), job.get('file', '') + '.part'):
            try:
                if path and os.path.exists(path):
                    os.remove(path)
            except OSError:
                pass
    return {'ok': True}


def list_downloads():
    with _download_lock:
        jobs = [public_download(job) for job in _downloads.values()]
    jobs.sort(key=lambda j: float(j.get('added') or 0), reverse=True)
    return jobs


def _window_title(user32, hwnd):
    length = user32.GetWindowTextLengthW(hwnd)
    if not length:
        return ''
    buf = ctypes.create_unicode_buffer(length + 1)
    user32.GetWindowTextW(hwnd, buf, length + 1)
    return buf.value


def _title_matches(title):
    low = (title or '').lower()
    return 'forge' in low or 'فورج' in low


def _window_pid(user32, hwnd):
    pid = wintypes.DWORD()
    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
    return int(pid.value)


def _find_app_window():
    """Find our own app window, preferring the foreground one by title."""
    if os.name != 'nt':
        return None
    user32 = ctypes.windll.user32
    current_pid = os.getpid()
    foreground = user32.GetForegroundWindow()
    if (foreground and user32.IsWindowVisible(foreground)
            and _title_matches(_window_title(user32, foreground))
            and _window_pid(user32, foreground) == current_pid):
        return foreground
    found = []

    def callback(hwnd, _):
        if not user32.IsWindowVisible(hwnd):
            return True
        if (_title_matches(_window_title(user32, hwnd))
                and _window_pid(user32, hwnd) == os.getpid()):
            found.append(hwnd)
            return False
        return True

    proto = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HWND, wintypes.LPARAM)
    user32.EnumWindows(proto(callback), 0)
    return found[0] if found else None


def window_action(action):
    """Drive only our own app window: custom titlebar without admin rights."""
    if os.name != 'nt':
        return {'ok': False, 'error': 'unsupported platform'}
    hwnd = _find_app_window()
    if not hwnd:
        return {'ok': False, 'error': 'app window not found'}
    user32 = ctypes.windll.user32
    GWL_STYLE, GWL_EXSTYLE = -16, -20
    WS_CAPTION = 0x00C00000
    WS_THICKFRAME = 0x00040000
    WS_SYSMENU = 0x00080000
    WS_EX_LAYERED = 0x00080000
    LWA_ALPHA = 0x2
    SW_MINIMIZE, SW_MAXIMIZE, SW_RESTORE = 6, 3, 9
    SWP_NOSIZE, SWP_NOMOVE, SWP_NOZORDER, SWP_FRAMECHANGED = 0x1, 0x2, 0x4, 0x20

    try:
        if action.startswith('opacity:'):
            try:
                value = float(action.split(':', 1)[1])
            except (ValueError, IndexError):
                return {'ok': False, 'error': 'bad opacity value'}
            value = max(0.0, min(1.0, value))
            current = user32.GetWindowLongW(hwnd, GWL_EXSTYLE)
            if value >= 0.999:
                if current & WS_EX_LAYERED:
                    user32.SetWindowLongW(hwnd, GWL_EXSTYLE, current & ~WS_EX_LAYERED)
                return {'ok': True, 'opacity': 1}
            if not current & WS_EX_LAYERED:
                user32.SetWindowLongW(hwnd, GWL_EXSTYLE, current | WS_EX_LAYERED)
            alpha = max(40, min(255, int(round(value * 255))))
            user32.SetLayeredWindowAttributes(hwnd, 0, alpha, LWA_ALPHA)
            return {'ok': True, 'opacity': round(value, 3)}
        if action == 'frameless':
            style = user32.GetWindowLongW(hwnd, GWL_STYLE)
            new_style = (style & ~WS_CAPTION) | WS_THICKFRAME | WS_SYSMENU
            if new_style != style:
                user32.SetWindowLongW(hwnd, GWL_STYLE, new_style)
                user32.SetWindowPos(
                    hwnd, 0, 0, 0, 0, 0,
                    SWP_NOSIZE | SWP_NOMOVE | SWP_NOZORDER | SWP_FRAMECHANGED)
            return {'ok': True, 'frameless': True}
        if action == 'minimize':
            user32.ShowWindow(hwnd, SW_MINIMIZE)
        elif action == 'togglemax':
            action = 'restore' if user32.IsZoomed(hwnd) else 'maximize'
            user32.ShowWindow(hwnd, SW_RESTORE if action == 'restore' else SW_MAXIMIZE)
        elif action == 'maximize':
            user32.ShowWindow(hwnd, SW_MAXIMIZE)
        elif action == 'restore':
            user32.ShowWindow(hwnd, SW_RESTORE)
        elif action == 'close':
            user32.PostMessageW(hwnd, 0x0010, 0, 0)  # WM_CLOSE
        elif action == 'drag':
            user32.ReleaseCapture()
            user32.SendMessageW(hwnd, 0x00A1, 0x0002, 0)  # WM_NCLBUTTONDOWN + HTCAPTION
        else:
            return {'ok': False, 'error': 'unknown action'}
        return {'ok': True, 'action': action}
    except Exception as error:
        return {'ok': False, 'error': str(error)}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=WEB, **kwargs)

    def log_message(self, fmt, *args):
        pass

    def send_json(self, value, status=200):
        body = json.dumps(value, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)

    def body_json(self):
        try:
            size = int(self.headers.get('Content-Length') or 0)
            if size < 0 or size > 1024 * 1024:
                return {}
            return json.loads(self.rfile.read(size).decode('utf-8')) if size else {}
        except Exception:
            return {}

    def send_local_file(self, file_path, content_type='video/mp4'):
        """Serve a completed download with byte-range support for seeking."""
        size = os.path.getsize(file_path)
        start, end = 0, size - 1
        header = self.headers.get('Range') or ''
        match = re.match(r'bytes=(\d+)-(\d*)', header)
        status = 200
        if match:
            start = int(match.group(1))
            if match.group(2):
                end = min(int(match.group(2)), size - 1)
            if start >= size or end < start:
                self.send_response(416)
                self.send_header('Content-Range', 'bytes */%d' % size)
                self.end_headers()
                return
            status = 206
        length = max(0, end - start + 1)
        self.send_response(status)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(length))
        self.send_header('Accept-Ranges', 'bytes')
        if status == 206:
            self.send_header('Content-Range', 'bytes %d-%d/%d' % (start, end, size))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        with open(file_path, 'rb') as handle:
            handle.seek(start)
            remaining = length
            while remaining > 0:
                chunk = handle.read(min(1024 * 1024, remaining))
                if not chunk:
                    break
                self.wfile.write(chunk)
                remaining -= len(chunk)

    def proxy(self, target):
        """Stream provider media in chunks (no full-file buffering) with range support.

        The old implementation called response.read() on an entire episode. On a
        machine with less RAM this stalled or killed playback, which is why some
        PCs could browse the library but could not play episodes.
        """
        target = provider_path(target)
        url = credentials()[0] + target
        headers = {'User-Agent': UA, 'Connection': 'close'}
        range_header = self.headers.get('Range')
        if range_header:
            headers['Range'] = range_header
        try:
            request = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(request, timeout=45) as response:
                content_type = response.headers.get('Content-Type') or 'video/mp4'
                is_playlist = (target.lower().endswith('.m3u8')
                               or 'mpegurl' in content_type.lower())
                if is_playlist:
                    final_url = response.geturl()
                    lines = []
                    for raw in response.read().decode('utf-8', 'replace').splitlines():
                        line = raw.strip()
                        if line and not line.startswith('#'):
                            absolute = urllib.parse.urljoin(final_url, line)
                            line = '/api/segment?url=' + urllib.parse.quote(absolute, safe='')
                        lines.append(line)
                    body = ('\n'.join(lines) + '\n').encode('utf-8')
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/vnd.apple.mpegurl')
                    self.send_header('Content-Length', str(len(body)))
                    self.send_header('Cache-Control', 'no-store')
                    self.end_headers()
                    self.wfile.write(body)
                    return
                status = 206 if (range_header and response.status == 206) else 200
                self.send_response(status)
                self.send_header('Content-Type', content_type)
                length = response.headers.get('Content-Length')
                if length:
                    self.send_header('Content-Length', length)
                self.send_header('Accept-Ranges', 'bytes')
                if status == 206:
                    content_range = response.headers.get('Content-Range')
                    if content_range:
                        self.send_header('Content-Range', content_range)
                self.send_header('Cache-Control', 'no-store')
                self.end_headers()
                while True:
                    chunk = response.read(1024 * 1024)
                    if not chunk:
                        break
                    self.wfile.write(chunk)
        except (BrokenPipeError, ConnectionResetError):
            return
        except Exception as error:
            self.send_json({'error': str(error)}, 502)

    def serve_hls_file(self, token, filename):
        with _transcode_lock:
            entry = _transcodes.get(token)
        if not entry or not filename or os.path.basename(filename) != filename:
            return self.send_json({'error': 'not found'}, 404)
        target = os.path.join(entry['folder'], filename)
        deadline = time.time() + 8
        while True:
            try:
                size = os.path.getsize(target)
            except OSError:
                size = 0
            if size > (40 if filename.endswith('.m3u8') else 0):
                break
            with _transcode_lock:
                current = _transcodes.get(token)
            if not current or (current['proc'].poll() is not None and not size):
                return self.send_json({'error': 'not ready'}, 404)
            if time.time() >= deadline:
                return self.send_json({'error': 'not ready'}, 504)
            time.sleep(0.1)
        try:
            with open(target, 'rb') as handle:
                body = handle.read()
        except OSError:
            return self.send_json({'error': 'not ready'}, 404)
        content_type = ('application/vnd.apple.mpegurl' if filename.endswith('.m3u8')
                        else 'video/mp2t')
        self.send_response(200)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        query = urllib.parse.parse_qs(parsed.query)

        if path.startswith('/api/hls/'):
            parts = path[len('/api/hls/'):].split('/')
            if len(parts) == 2:
                return self.serve_hls_file(parts[0], parts[1])
            return self.send_json({'error': 'not found'}, 404)
        if path == '/api/transcode':
            target = (query.get('path') or [''])[0]
            if not target.startswith(('/series/', '/movie/')):
                return self.send_json({'error': 'invalid path'}, 400)
            try:
                start = float((query.get('start') or ['0'])[0])
            except ValueError:
                start = 0
            return self.send_json(start_transcode(target, start))
        if path == '/api/duration':
            target = (query.get('path') or [''])[0]
            if not target.startswith(('/series/', '/movie/')):
                return self.send_json({'error': 'invalid path'}, 400)
            return self.send_json({'duration': probe_duration(target)})
        if path == '/api/transcode-stop':
            stop_transcode((query.get('token') or [''])[0])
            return self.send_json({'ok': True})
        if path == '/api/transcode-stop-all':
            return self.send_json({'ok': True, 'stopped': stop_all_transcodes()})
        if path == '/api/window':
            return self.send_json(window_action((query.get('action') or [''])[0]))
        if path == '/api/external-player':
            target = (query.get('url') or [''])[0]
            if not target.startswith(('http://', 'https://')):
                return self.send_json({'ok': False, 'error': 'invalid url'}, 400)
            exe = potplayer_exe()
            if not exe:
                return self.send_json({'ok': False, 'error': 'PotPlayer not found'}, 404)
            try:
                subprocess.Popen([exe, target], creationflags=no_window_flags())
                return self.send_json({'ok': True})
            except Exception as error:
                return self.send_json({'ok': False, 'error': str(error)}, 500)
        if path == '/api/health':
            return self.send_json({'ok': True, 'app': APP_NAME, 'version': 3,
                                   'configured': is_configured()})
        if path == '/api/config':
            config = load_config()
            config['configured'] = is_configured()
            return self.send_json(config)
        if path == '/api/downloads':
            return self.send_json({'jobs': list_downloads(), 'configured': is_configured()})
        if path == '/api/download/file':
            job_id = (query.get('id') or [''])[0]
            with _download_lock:
                job = _downloads.get(job_id)
            file_path = (job or {}).get('file') or ''
            if not job or job.get('status') != 'done' or not os.path.exists(file_path):
                return self.send_json({'error': 'file not found'}, 404)
            content_type = ('video/x-matroska' if file_path.lower().endswith('.mkv')
                            else 'video/mp4')
            try:
                return self.send_local_file(file_path, content_type)
            except Exception as error:
                return self.send_json({'error': str(error)}, 500)
        if path == '/api/catalog':
            try:
                return self.send_json(catalog())
            except Exception as error:
                if isinstance(error, ConfigError):
                    return self.send_json({'error': str(error)}, 400)
                return self.send_json({'error': str(error)}, 500)
        if path == '/api/series':
            sid = (query.get('id') or [''])[0]
            try:
                return self.send_json(series_info(sid))
            except Exception as error:
                if isinstance(error, ConfigError):
                    return self.send_json({'error': str(error)}, 400)
                return self.send_json({'error': str(error)}, 500)
        if path == '/api/movie':
            mid = (query.get('id') or [''])[0]
            try:
                return self.send_json(movie_info(mid))
            except Exception as error:
                if isinstance(error, ConfigError):
                    return self.send_json({'error': str(error)}, 400)
                return self.send_json({'error': str(error)}, 500)
        if path == '/api/calendar':
            try:
                return self.send_json(calendar_events())
            except Exception as error:
                return self.send_json({'error': str(error)}, 500)
        if path == '/api/progress':
            return self.send_json(json_file('progress.json', {}))
        if path == '/api/favourites':
            return self.send_json(json_file('favourites.json', {}))
        if path == '/api/settings':
            settings = json_file('settings.json', {})
            settings.setdefault('lang', 'ar')
            settings.setdefault('theme', 'forge')
            settings.setdefault('transparency', 'off')
            settings.setdefault('player', 'builtin')
            settings.setdefault('homeRows', None)
            settings.setdefault('volume', 1)
            settings.setdefault('muted', False)
            for key in ('liked', 'hidden', 'hiddenContinue'):
                if not isinstance(settings.get(key), dict):
                    settings[key] = {}
            return self.send_json(normalise_shell_settings(settings))
        if path == '/api/refresh':
            clear_provider_cache()
            try:
                return self.send_json({'ok': True, 'counts': {
                    key: len(value) for key, value in catalog().items()
                    if isinstance(value, list)}})
            except Exception as error:
                if isinstance(error, ConfigError):
                    return self.send_json({'error': str(error)}, 400)
                return self.send_json({'error': str(error)}, 500)
        if path == '/api/segment':
            target = (query.get('url') or [''])[0]
            if not target.startswith(('http://', 'https://')) or not is_safe_public_url(target):
                return self.send_json({'error': 'invalid url'}, 400)
            try:
                request = urllib.request.Request(target, headers={'User-Agent': UA})
                opener = urllib.request.build_opener(_SafeRedirectHandler())
                with opener.open(request, timeout=30) as response:
                    content_type = response.headers.get('Content-Type') or 'video/mp2t'
                    length = response.headers.get('Content-Length')
                    self.send_response(200)
                    self.send_header('Content-Type', content_type)
                    if length:
                        self.send_header('Content-Length', length)
                    self.send_header('Cache-Control', 'no-store')
                    self.end_headers()
                    while True:
                        chunk = response.read(256 * 1024)
                        if not chunk:
                            break
                        self.wfile.write(chunk)
            except (BrokenPipeError, ConnectionResetError):
                pass
            except Exception as error:
                self.send_json({'error': str(error)}, 502)
            return
        if path == '/api/stream':
            target = (query.get('path') or [''])[0]
            if not target.startswith(('/series/', '/movie/', '/live/')):
                return self.send_json({'error': 'invalid path'}, 400)
            return self.proxy(target)
        if path == '/api/image':
            target = unwrap_image_url(raw_url((query.get('url') or [''])[0]))
            if not target.startswith(('http://', 'https://')) or not is_safe_public_url(target):
                return self.send_json({'error': 'invalid url'}, 400)
            body = PLACEHOLDER_IMAGE
            content_type = 'image/svg+xml'
            try:
                request = urllib.request.Request(target, headers={'User-Agent': UA})
                opener = urllib.request.build_opener(_SafeRedirectHandler())
                with opener.open(request, timeout=25) as response:
                    fetched_type = response.headers.get('Content-Type') or 'image/jpeg'
                    fetched = response.read()
                if fetched_type.lower().startswith('image/') and fetched:
                    body = fetched
                    content_type = fetched_type
            except Exception:
                pass
            self.send_response(200)
            self.send_header('Content-Type', content_type)
            self.send_header('Cache-Control', 'public, max-age=86400')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        return super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        query = urllib.parse.parse_qs(parsed.query)
        if path == '/api/config':
            data = self.body_json()
            base = str(data.get('base') or '').strip().rstrip('/')
            if not re.match(r'^https?://', base, re.I):
                return self.send_json({'error': ' رابط المزوّد يجب أن يبدأ بـ http:// أو https://'}, 400)
            config = save_config({'base': base,
                                  'username': data.get('username') or '',
                                  'password': data.get('password') or ''})
            clear_provider_cache()
            stop_all_transcodes()
            config['configured'] = is_configured()
            return self.send_json(config)
        if path == '/api/download/start':
            try:
                return self.send_json(start_download(self.body_json()))
            except Exception as error:
                if isinstance(error, ConfigError):
                    return self.send_json({'error': str(error)}, 400)
                return self.send_json({'error': str(error)}, 500)
        if path == '/api/download/cancel':
            return self.send_json(cancel_download(str(self.body_json().get('id') or '')))
        if path == '/api/download/remove':
            return self.send_json(remove_download(str(self.body_json().get('id') or '')))
        if path == '/api/transcode-stop':
            stop_transcode((query.get('token') or [''])[0])
            return self.send_json({'ok': True})
        if path == '/api/transcode-stop-all':
            return self.send_json({'ok': True, 'stopped': stop_all_transcodes()})
        if path == '/api/progress':
            data = self.body_json()
            sanitized = {}
            if isinstance(data, dict):
                for key, value in list(data.items())[:500]:
                    if not isinstance(key, str) or not key or len(key) > 512:
                        continue
                    if not isinstance(value, dict):
                        continue
                    entry = {}
                    for field in ('pos', 'total', 'done', 'ts', 'title', 'series',
                                  'icon', 'type', 'sid', 'eid'):
                        if field not in value:
                            continue
                        raw = value[field]
                        if field in ('pos', 'total'):
                            try:
                                entry[field] = max(0, int(float(raw)))
                            except (TypeError, ValueError):
                                continue
                        elif field == 'done':
                            entry[field] = bool(raw)
                        elif field == 'ts':
                            try:
                                entry[field] = float(raw)
                            except (TypeError, ValueError):
                                continue
                        else:
                            entry[field] = str(raw or '')[:500]
                    sanitized[key] = entry
            with _cache_lock:
                current = json_file('progress.json', {})
                if not isinstance(current, dict):
                    current = {}
                current.update(sanitized)
                save_json('progress.json', current)
            return self.send_json({'ok': True, 'saved': len(sanitized)})
        if path == '/api/progress-delete':
            key = str(self.body_json().get('key') or '')
            if key:
                with _cache_lock:
                    current = json_file('progress.json', {})
                    if key in current:
                        del current[key]
                        save_json('progress.json', current)
            return self.send_json({'ok': True})
        if path == '/api/progress-clear':
            save_json('progress.json', {})
            return self.send_json({'ok': True})
        if path == '/api/favourites':
            data = self.body_json()
            if not isinstance(data, dict):
                data = {}
            save_json('favourites.json', data)
            return self.send_json({'ok': True})
        if path == '/api/settings':
            data = self.body_json()
            if not isinstance(data, dict):
                data = {}
            allowed = {'lang', 'theme', 'transparency', 'player', 'homeRows',
                       'volume', 'muted', 'liked', 'hidden', 'hiddenContinue',
                       'sidebarCollapsed', 'navGroups', 'libraryTab',
                       'autoNext', 'defaultSpeed', 'seekStep', 'autoResume',
                       'showRemaining', 'bufferMode', 'preferredAudio',
                       'preferredSubtitle', 'picture', 'upscaleMode'}
            with _json_lock:
                current = json_file('settings.json', {})
                current.setdefault('lang', 'ar')
                current.setdefault('theme', 'forge')
                current.setdefault('transparency', 'off')
                current.setdefault('player', 'builtin')
                current.setdefault('homeRows', None)
                current.setdefault('volume', 1)
                current.setdefault('muted', False)
                current.setdefault('autoNext', True)
                current.setdefault('defaultSpeed', 1)
                current.setdefault('seekStep', 10)
                for key in ('liked', 'hidden', 'hiddenContinue'):
                    if not isinstance(current.get(key), dict):
                        current[key] = {}
                for key in allowed:
                    if key in data:
                        current[key] = data[key]
                if current.get('theme') not in THEME_IDS:
                    current['theme'] = 'forge'
                if current.get('transparency') not in TRANSPARENCY_IDS:
                    current['transparency'] = 'off'
                if current.get('player') not in ('builtin',):
                    current['player'] = 'builtin'
                if current.get('libraryTab') not in LIBRARY_TAB_IDS:
                    current['libraryTab'] = 'all'
                if not isinstance(current.get('homeRows'), (list, type(None))):
                    current['homeRows'] = None
                if not isinstance(current.get('navGroups'), dict):
                    current['navGroups'] = {'browse': True, 'account': True}
                for key in ('liked', 'hidden', 'hiddenContinue'):
                    if not isinstance(current.get(key), dict):
                        current[key] = {}
                normalise_shell_settings(current)
                save_json('settings.json', current)
            return self.send_json(current)
        return self.send_json({'error': 'not found'}, 404)


if __name__ == '__main__':
    stop_all_transcodes()
    port = int(os.environ.get('FORGE_PORT') or PORT)
    try:
        httpd = ThreadingHTTPServer(('127.0.0.1', port), Handler)
    except OSError:
        # Never die silently because another app owns the default port.
        httpd = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        port = httpd.server_address[1]
    print('Forge running at http://127.0.0.1:%d' % port, flush=True)
    httpd.serve_forever()
