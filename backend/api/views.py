import json
import os
import re
import threading
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from django.contrib.auth import authenticate
from django.db import connection
from django.http import HttpResponse
from django.utils import timezone
from rest_framework import viewsets
from rest_framework.authtoken.models import Token
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import CandidateCV, EmployerInquiry, Job, SSWRegistration
from .serializers import CandidateCVSerializer, EmployerInquirySerializer, JobSerializer, SSWRegistrationSerializer


def backend_status_page(request):
    """Designed landing page at / confirming the backend API is connected and running."""
    db_ok = True
    db_error = ""
    try:
        connection.ensure_connection()
    except Exception as exc:
        db_ok = False
        db_error = str(exc)

    now = timezone.now().strftime("%Y-%m-%d %H:%M:%S UTC")
    db_badge_cls = "badge-ok" if db_ok else "badge-err"
    db_label = "Database Connected" if db_ok else f"Database Error: {db_error}"

    html = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Sanjana HR — Backend Connected</title>
  <style>
    :root {{
      --bg: #0b1120;
      --card: #111827;
      --border: rgba(255,255,255,.08);
      --text: #f3f4f6;
      --muted: #9ca3af;
      --accent: #10b981;
      --crimson: #cc0a2f;
    }}
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    body {{
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;
      background:
        radial-gradient(600px circle at 15% 15%, rgba(204,10,47,.16), transparent 60%),
        radial-gradient(600px circle at 85% 85%, rgba(16,185,129,.14), transparent 60%),
        var(--bg);
      color: var(--text);
    }}
    .card {{
      width: 100%;
      max-width: 560px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 32px;
      box-shadow: 0 24px 60px rgba(0,0,0,.45);
    }}
    .top {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }}
    .brand {{
      font-size: 13px;
      font-weight: 700;
      letter-spacing: .08em;
      text-transform: uppercase;
      color: #f87171;
    }}
    .status-pill {{
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      border-radius: 999px;
      background: rgba(16,185,129,.14);
      border: 1px solid rgba(16,185,129,.35);
      color: #6ee7b7;
      font-size: 13px;
      font-weight: 600;
    }}
    .dot {{
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 0 0 rgba(16,185,129,.7);
      animation: pulse 1.8s infinite;
    }}
    @keyframes pulse {{
      0% {{ box-shadow: 0 0 0 0 rgba(16,185,129,.7); }}
      70% {{ box-shadow: 0 0 0 8px rgba(16,185,129,0); }}
      100% {{ box-shadow: 0 0 0 0 rgba(16,185,129,0); }}
    }}
    h1 {{
      font-size: 28px;
      font-weight: 700;
      letter-spacing: -.02em;
      margin-bottom: 8px;
    }}
    p.sub {{
      color: var(--muted);
      font-size: 15px;
      line-height: 1.55;
      margin-bottom: 24px;
    }}
    .grid {{
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 12px;
      margin-bottom: 24px;
    }}
    .box {{
      background: rgba(255,255,255,.03);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px 16px;
    }}
    .box-label {{
      font-size: 12px;
      color: var(--muted);
      margin-bottom: 4px;
    }}
    .box-val {{
      font-size: 14px;
      font-weight: 600;
    }}
    .badge-ok {{ color: #6ee7b7; }}
    .badge-err {{ color: #fca5a5; }}
    .endpoints-title {{
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: .08em;
      color: var(--muted);
      margin-bottom: 10px;
      font-weight: 600;
    }}
    .endpoints {{
      display: flex;
      flex-direction: column;
      gap: 8px;
    }}
    .ep {{
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 14px;
      border-radius: 10px;
      background: rgba(255,255,255,.03);
      border: 1px solid var(--border);
      font-size: 13.5px;
      text-decoration: none;
      color: var(--text);
    }}
    .ep:hover {{ border-color: rgba(255,255,255,.22); }}
    .ep code {{
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      color: #93c5fd;
    }}
    .ep span {{ color: var(--muted); font-size: 12px; }}
  </style>
</head>
<body>
  <main class="card">
    <div class="top">
      <span class="brand">Sanjana HR Platform</span>
      <span class="status-pill"><span class="dot"></span> Backend Connected</span>
    </div>
    <h1>API Server is Online</h1>
    <p class="sub">
      The Django REST backend is active and ready to handle job listings, candidate CV submissions, and admin requests.
    </p>
    <div class="grid">
      <div class="box">
        <div class="box-label">Database Status</div>
        <div class="box-val {db_badge_cls}">{db_label}</div>
      </div>
      <div class="box">
        <div class="box-label">Server Time</div>
        <div class="box-val">{now}</div>
      </div>
    </div>
    <div class="endpoints-title">API Endpoints</div>
    <div class="endpoints">
      <a class="ep" href="/api/jobs/"><code>GET /api/jobs/</code><span>Public job listings</span></a>
      <div class="ep"><code>POST /api/cvs/</code><span>Save candidate CV (Admin only read/download)</span></div>
      <div class="ep"><code>POST /api/auth/login/</code><span>Admin token authentication</span></div>
      <a class="ep" href="/admin/"><code>/admin/</code><span>Django admin interface</span></a>
    </div>
  </main>
</body>
</html>"""
    return HttpResponse(html)


class JobViewSet(viewsets.ModelViewSet):
    """Public read access; create/update/delete need an admin token."""
    queryset = Job.objects.all()
    serializer_class = JobSerializer

    def get_permissions(self):
        if self.action in ('list', 'retrieve'):
            return [AllowAny()]
        return super().get_permissions()


class CandidateCVViewSet(viewsets.ModelViewSet):
    """Anyone can submit/save a CV; only authenticated admins can list, view, or delete CVs."""
    queryset = CandidateCV.objects.all()
    serializer_class = CandidateCVSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return super().get_permissions()

    def perform_create(self, serializer):
        data = self.request.data.get('data') or {}
        if not isinstance(data, dict):
            data = {}
        full_name = self.request.data.get('full_name') or data.get('fullName', '')
        email = self.request.data.get('email') or data.get('email', '')
        phone = self.request.data.get('phone') or data.get('phone', '')
        serializer.save(
            full_name=str(full_name)[:200],
            email=str(email)[:200],
            phone=str(phone)[:100],
        )

    @action(detail=True, methods=['post'])
    def translate_jp(self, request, pk=None):
        """Translate English CV field values to Japanese for admin PDF export."""
        cv = self.get_object()
        raw = cv.data if isinstance(cv.data, dict) else {}
        skip_keys = {'photo', 'email', 'phone', 'dob', 'height', 'weight', 'footSize'}
        quick_map = {
            'yes': 'はい',
            'no': 'いいえ',
            'male': '男性',
            'female': '女性',
            'single': '未婚',
            'married': '既婚',
            'divorced': '離婚',
            'widowed': '死別',
            'full-time': '正社員',
            'part-time': 'パート・アルバイト',
            'contract': '契約社員',
            'self-employed': '自営業',
            'internship': 'インターンシップ',
            'none': 'なし',
            'n/a': 'なし',
            'bangladesh': 'バングラデシュ',
            'bangladeshi': 'バングラデシュ',
            'dhaka': 'ダッカ',
            'islam': 'イスラム教',
            'muslim': 'イスラム教',
            'hindu': 'ヒンドゥー教',
            'hinduism': 'ヒンドゥー教',
            'buddhism': '仏教',
            'christianity': 'キリスト教',
        }

        def to_ja(text: str) -> str:
            s = text.strip()
            if not s:
                return text
            if s.lower() in quick_map:
                return quick_map[s.lower()]
            if re.fullmatch(r'[\d\-./:+()\s]+', s):
                return text
            # Already contains Japanese characters
            if re.search(r'[\u3040-\u30ff\u4e00-\u9faf]', s):
                return text
            try:
                q = urllib.parse.quote(s)
                url = f'https://api.mymemory.translated.net/get?q={q}&langpair=en|ja'
                req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req, timeout=8) as r:
                    payload = json.loads(r.read().decode('utf-8'))
                translated = (payload.get('responseData') or {}).get('translatedText') or ''
                return translated.strip() or text
            except Exception:
                return text

        translated = {}
        to_translate = {}
        for k, v in raw.items():
            if not isinstance(v, str) or k in skip_keys or k.endswith(('Start', 'End')):
                translated[k] = v
            else:
                to_translate[k] = v

        if to_translate:
            with ThreadPoolExecutor(max_workers=8) as pool:
                results = pool.map(lambda item: (item[0], to_ja(item[1])), to_translate.items())
                for k, val in results:
                    translated[k] = val

        return Response({'data': translated})


class SSWRegistrationViewSet(viewsets.ModelViewSet):
    """Anyone can submit a registration; only authenticated admins can list, view, or delete."""
    queryset = SSWRegistration.objects.all()
    serializer_class = SSWRegistrationSerializer

    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return super().get_permissions()


class EmployerInquiryViewSet(viewsets.ModelViewSet):
    """Anyone can submit an employer inquiry; only authenticated admins can view or delete."""
    queryset = EmployerInquiry.objects.all()
    serializer_class = EmployerInquirySerializer

    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return super().get_permissions()


class LoginView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        user = authenticate(username=request.data.get('username'), password=request.data.get('password'))
        if not user or not user.is_staff:
            return Response({'detail': 'Invalid username or password'}, status=400)
        token, _ = Token.objects.get_or_create(user=user)
        return Response({'token': token.key})


_JA_CACHE_PATH = Path(__file__).resolve().parent.parent / 'ja_cache.json'
_JA_CACHE_LOCK = threading.Lock()


def _load_ja_cache() -> dict:
    try:
        if _JA_CACHE_PATH.exists():
            return json.loads(_JA_CACHE_PATH.read_text('utf-8'))
    except Exception:
        pass
    return {}


def _save_ja_cache(cache: dict) -> None:
    try:
        _JA_CACHE_PATH.write_text(json.dumps(cache, ensure_ascii=False), 'utf-8')
    except Exception:
        pass


def _google_translate_batch(lines: list[str]) -> list[str] | None:
    if not lines:
        return []
    safe_lines = [s.replace('\n', ' ').strip() for s in lines]
    joined = '\n'.join(safe_lines)
    try:
        q = urllib.parse.quote(joined)
        url = f'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ja&dt=t&q={q}'
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=10) as r:
            payload = json.loads(r.read().decode('utf-8'))
        translated_joined = ''.join(part[0] for part in payload[0] if part and part[0])
        parts = [p.strip() for p in translated_joined.split('\n')]
        if len(parts) == len(lines):
            return parts
    except Exception:
        pass
    return None


def _translate_single_fallback(text: str) -> str:
    try:
        q = urllib.parse.quote(text)
        url = f'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ja&dt=t&q={q}'
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=6) as r:
            payload = json.loads(r.read().decode('utf-8'))
        res = ''.join(part[0] for part in payload[0] if part and part[0]).strip()
        if res and res != text:
            return res
    except Exception:
        pass
    try:
        q = urllib.parse.quote(text)
        url = f'https://api.mymemory.translated.net/get?q={q}&langpair=en|ja'
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=6) as r:
            payload = json.loads(r.read().decode('utf-8'))
        res = ((payload.get('responseData') or {}).get('translatedText') or '').strip()
        if res and res != text:
            return res
    except Exception:
        pass
    return text


def _translate_batch_en_to_ja(texts: list[str]) -> dict[str, str]:
    with _JA_CACHE_LOCK:
        cache = _load_ja_cache()

    out: dict[str, str] = {}
    missing: list[str] = []
    for raw in texts:
        s = raw.strip()
        if not s or len(s) > 1000 or re.fullmatch(r'[\d\-./:+()%\s,·|•@]+', s) or re.search(r'[\u3040-\u30ff\u4e00-\u9faf]', s):
            continue
        if s in cache:
            out[s] = cache[s]
        else:
            missing.append(s)

    if not missing:
        return out

    new_entries: dict[str, str] = {}
    # Group into ~1200-char batches so Google Translate handles all of them in 1-2 requests
    chunk: list[str] = []
    chunk_len = 0
    chunks: list[list[str]] = []
    for item in missing:
        if chunk and chunk_len + len(item) + 1 > 1200:
            chunks.append(chunk)
            chunk = [item]
            chunk_len = len(item)
        else:
            chunk.append(item)
            chunk_len += len(item) + 1
    if chunk:
        chunks.append(chunk)

    for c in chunks:
        res_list = _google_translate_batch(c)
        if res_list is not None:
            for orig, ja in zip(c, res_list):
                if ja and ja != orig:
                    out[orig] = ja
                    new_entries[orig] = ja
        else:
            for orig in c:
                ja = _translate_single_fallback(orig)
                if ja and ja != orig:
                    out[orig] = ja
                    new_entries[orig] = ja

    if new_entries:
        with _JA_CACHE_LOCK:
            latest = _load_ja_cache()
            latest.update(new_entries)
            _save_ja_cache(latest)

    return out


class TranslateBatchView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        texts = request.data.get('texts')
        if not isinstance(texts, list):
            return Response({'translations': {}})
        unique = [t for t in dict.fromkeys(str(x).strip() for x in texts if isinstance(x, str)) if t][:60]
        return Response({'translations': _translate_batch_en_to_ja(unique)})


_SAFE_CAPI_KEYS = {
    'job_id', 'job_title', 'sector', 'country', 'content_name',
    'content_category', 'role', 'utm_source', 'utm_medium',
    'utm_campaign', 'utm_term', 'utm_content', 'button_label',
}


class MetaCapiView(APIView):
    """Server-side Meta Conversions API endpoint with strict PII/sensitive-data filtering."""
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        event_name = str(request.data.get('event_name') or '').strip()[:64]
        event_id = str(request.data.get('event_id') or '').strip()[:128]
        event_source_url = str(request.data.get('event_source_url') or '').strip()[:500]
        raw_custom = request.data.get('custom_data')
        if not event_name or not event_id:
            return Response({'detail': 'event_name and event_id are required'}, status=400)

        custom_data = {}
        if isinstance(raw_custom, dict):
            for k, v in raw_custom.items():
                if k in _SAFE_CAPI_KEYS and isinstance(v, (str, int, float, bool)):
                    custom_data[k] = str(v)[:200] if isinstance(v, str) else v

        pixel_id = os.environ.get('META_PIXEL_ID', '1708388337297926')
        access_token = os.environ.get('META_CAPI_ACCESS_TOKEN', '').strip()
        test_code = os.environ.get('META_TEST_EVENT_CODE', '').strip()

        ip = (request.META.get('HTTP_X_FORWARDED_FOR') or request.META.get('REMOTE_ADDR') or '').split(',')[0].strip()
        ua = request.META.get('HTTP_USER_AGENT', '')

        event_payload = {
            'event_name': event_name,
            'event_time': int(time.time()),
            'event_id': event_id,
            'action_source': 'website',
            'event_source_url': event_source_url,
            'user_data': {
                **({'client_ip_address': ip} if ip else {}),
                **({'client_user_agent': ua} if ua else {}),
            },
            'custom_data': custom_data,
        }

        if not access_token:
            return Response({'status': 'ready', 'deduplicated_event_id': event_id, 'pixel_id': pixel_id})

        body: dict = {'data': [event_payload]}
        if test_code:
            body['test_event_code'] = test_code

        try:
            url = f'https://graph.facebook.com/v21.0/{pixel_id}/events?access_token={urllib.parse.quote(access_token)}'
            req = urllib.request.Request(
                url,
                data=json.dumps(body).encode('utf-8'),
                headers={'Content-Type': 'application/json'},
            )
            with urllib.request.urlopen(req, timeout=8) as r:
                meta_resp = json.loads(r.read().decode('utf-8'))
            return Response({'status': 'sent', 'deduplicated_event_id': event_id, 'meta': meta_resp})
        except Exception as exc:
            return Response({'status': 'error', 'detail': str(exc)}, status=502)
