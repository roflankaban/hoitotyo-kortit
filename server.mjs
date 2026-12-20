import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.join(__dirname, 'dist');
const ENV_PATH = path.join(__dirname, '.env');

function loadDotEnv(filePath) {
  if (!fs.existsSync(filePath)) return;
  const raw = fs.readFileSync(filePath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadDotEnv(ENV_PATH);

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 5010);
const APP_PASSWORD = (process.env.APP_PASSWORD || '').trim();
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const COOKIE_NAME = 'hoitotyo_session';
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const MAX_FAILS = 15;
const FAIL_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

const failedAttempts = new Map(); // ip -> { count, resetAt }

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
};

function sha256Buf(str) {
  return crypto.createHash('sha256').update(str, 'utf8').digest();
}

function passwordFingerprint() {
  return crypto.createHash('sha256').update(APP_PASSWORD, 'utf8').digest('hex').slice(0, 16);
}

function verifyPassword(input) {
  if (!APP_PASSWORD) return true;
  if (typeof input !== 'string') return false;
  const a = sha256Buf(input);
  const b = sha256Buf(APP_PASSWORD);
  return crypto.timingSafeEqual(a, b);
}

function signSession(expMs) {
  const payload = `${expMs}:${passwordFingerprint()}`;
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  return `${expMs}.${sig}`;
}

function verifySessionToken(token) {
  if (!APP_PASSWORD) return true;
  if (!token || typeof token !== 'string') return false;
  const dotIdx = token.indexOf('.');
  if (dotIdx === -1) return false;
  const expStr = token.slice(0, dotIdx);
  const sigHex = token.slice(dotIdx + 1);
  const expMs = Number(expStr);
  if (!Number.isFinite(expMs) || expMs < Date.now()) return false;
  if (!/^[0-9a-f]{64}$/i.test(sigHex)) return false;

  const expectedToken = signSession(expMs);
  const expectedSig = expectedToken.slice(expectedToken.indexOf('.') + 1);
  const a = Buffer.from(sigHex, 'hex');
  const b = Buffer.from(expectedSig, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (key) result[key] = decodeURIComponent(val);
  }
  return result;
}

function isAuthenticated(req) {
  if (!APP_PASSWORD) return true;
  const cookies = parseCookies(req.headers.cookie);
  return verifySessionToken(cookies[COOKIE_NAME]);
}

function isHttpsRequest(req) {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  return proto === 'https';
}

function getClientIp(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return forwarded || req.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const entry = failedAttempts.get(ip);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    failedAttempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_FAILS;
}

function recordFailure(ip) {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    failedAttempts.set(ip, { count: 1, resetAt: now + FAIL_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearFailures(ip) {
  failedAttempts.delete(ip);
}

function buildCookieHeader(value, maxAgeSec, req) {
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(value)}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${maxAgeSec}`,
  ];
  if (isHttpsRequest(req)) parts.push('Secure');
  return parts.join('; ');
}

function readBody(req, maxBytes = 16 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res, status, data, extraHeaders = {}) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(payload);
}

function renderLoginPage(errorMessage = '') {
  const errorBlock = errorMessage
    ? `<div class="err" role="alert">${errorMessage}</div>`
    : `<div class="err" id="err" role="alert" hidden></div>`;
  return `<!doctype html>
<html lang="uk">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Вхід — Hoitotyö Korteissa</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&family=Plus+Jakarta+Sans:wght@700;800&display=swap"
      rel="stylesheet"
    />
    <style>
      :root {
        --navy: #1b365d;
        --navy-deep: #132847;
        --red: #e53935;
        --red-light: #ec4c47;
        --sky: #dceefb;
        --cream: #fff4d6;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        font-family: 'Nunito', system-ui, -apple-system, sans-serif;
        background:
          radial-gradient(circle at 15% 10%, rgba(220, 238, 251, 0.9) 0%, transparent 45%),
          radial-gradient(circle at 88% 85%, rgba(255, 244, 214, 0.85) 0%, transparent 45%),
          #f1f5f9;
        color: #1e293b;
      }
      .card {
        width: 100%;
        max-width: 410px;
        background: #fff;
        border-radius: 24px;
        padding: 8px;
        box-shadow: 0 20px 45px rgba(27, 54, 93, 0.16), 0 4px 12px rgba(27, 54, 93, 0.08);
      }
      .inner {
        border-radius: 18px;
        overflow: hidden;
      }
      .head {
        background: linear-gradient(180deg, var(--red) 0%, var(--red-light) 100%);
        color: #fff;
        text-align: center;
        padding: 26px 22px 22px;
      }
      .icon {
        width: 58px;
        height: 58px;
        margin: 0 auto 12px;
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.2);
        border: 2px solid rgba(255, 255, 255, 0.38);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .pill {
        display: inline-block;
        background: var(--navy);
        color: #fff;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.08em;
        padding: 4px 12px;
        border-radius: 999px;
        margin-bottom: 8px;
        text-transform: uppercase;
      }
      h1 {
        margin: 0;
        font-family: 'Plus Jakarta Sans', 'Nunito', sans-serif;
        font-size: 23px;
        font-weight: 800;
        line-height: 1.15;
      }
      .sub {
        margin: 6px 0 0;
        font-size: 13.5px;
        font-weight: 600;
        opacity: 0.94;
      }
      .body {
        background: #f8fafc;
        padding: 24px 22px 22px;
      }
      label {
        display: block;
        font-size: 13px;
        font-weight: 800;
        color: var(--navy);
        margin-bottom: 8px;
      }
      input[type="password"] {
        width: 100%;
        border: 2px solid #cbd5e1;
        border-radius: 12px;
        padding: 12px 14px;
        font-family: inherit;
        font-size: 16px;
        font-weight: 700;
        color: var(--navy);
        background: #fff;
        outline: none;
        transition: border-color 0.15s, box-shadow 0.15s;
      }
      input[type="password"]:focus {
        border-color: var(--navy);
        box-shadow: 0 0 0 3px rgba(27, 54, 93, 0.14);
      }
      .err {
        margin-top: 12px;
        padding: 10px 12px;
        border-radius: 10px;
        background: #fee2e2;
        border: 1px solid #fca5a5;
        color: #991b1b;
        font-size: 13px;
        font-weight: 800;
      }
      button {
        margin-top: 16px;
        width: 100%;
        border: 0;
        border-radius: 12px;
        padding: 13px 18px;
        background: var(--navy);
        color: #fff;
        font-family: inherit;
        font-size: 15px;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 6px 14px rgba(27, 54, 93, 0.24);
        transition: background 0.15s, transform 0.12s;
      }
      button:hover { background: var(--navy-deep); }
      button:active { transform: scale(0.98); }
      button:disabled { opacity: 0.65; cursor: wait; }
      .foot {
        background: var(--navy);
        color: rgba(255, 255, 255, 0.85);
        text-align: center;
        font-size: 11px;
        font-weight: 700;
        padding: 9px 14px;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <div class="inner">
        <header class="head">
          <div class="icon" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/>
              <path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>
            </svg>
          </div>
          <div class="pill">Hoitotyö Korteissa</div>
          <h1>Вхід / Kirjautuminen</h1>
          <p class="sub">Введіть пароль для доступу до карток</p>
        </header>
        <form class="body" id="loginForm" method="POST" action="/api/login">
          <label for="password">Пароль / Salasana</label>
          <input id="password" name="password" type="password" autocomplete="current-password" placeholder="••••••••" required autofocus />
          ${errorBlock}
          <button type="submit" id="submitBtn">Увійти / Kirjaudu</button>
        </form>
        <footer class="foot">Visuaaliset oppimiskortit • Protected Access</footer>
      </div>
    </main>
    <script>
      const form = document.getElementById('loginForm');
      const input = document.getElementById('password');
      const err = document.getElementById('err');
      const btn = document.getElementById('submitBtn');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (err) err.hidden = true;
        btn.disabled = true;
        try {
          const res = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: input.value }),
          });
          if (res.ok) {
            window.location.replace('/');
            return;
          }
          const data = await res.json().catch(() => ({}));
          if (err) {
            err.textContent = data.error || 'Невірний пароль / Väärä salasana';
            err.hidden = false;
          }
          input.select();
        } catch {
          if (err) {
            err.textContent = 'Помилка з’єднання / Yhteysvirhe';
            err.hidden = false;
          }
        } finally {
          btn.disabled = false;
        }
      });
    </script>
  </body>
</html>`;
}

function serveStaticFile(res, urlPath) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPath);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }

  if (decodedPath === '/') decodedPath = '/index.html';
  const normalized = path.normalize(decodedPath).replace(/^(\.\.(\/|\\|$))+/, '');
  let filePath = path.join(DIST_DIR, normalized);

  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  let isFallback = false;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // Do not fall back to index.html for missing hashed assets
    if (path.extname(decodedPath)) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    filePath = path.join(DIST_DIR, 'index.html');
    isFallback = true;
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(500);
    res.end('dist/index.html not found. Run npm run build first.');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const isAsset = !isFallback && decodedPath.startsWith('/assets/');
  const cacheControl = isAsset
    ? 'public, max-age=31536000, immutable'
    : 'no-cache';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method || 'GET';

  if (pathname === '/api/auth-status' && method === 'GET') {
    sendJson(res, 200, {
      authEnabled: Boolean(APP_PASSWORD),
      authenticated: isAuthenticated(req),
    });
    return;
  }

  if (pathname === '/login' && method === 'GET') {
    if (isAuthenticated(req)) {
      res.writeHead(302, { Location: '/', 'Cache-Control': 'no-store' });
      res.end();
      return;
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(renderLoginPage());
    return;
  }

  if (pathname === '/api/login' && method === 'POST') {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      sendJson(res, 429, {
        ok: false,
        error: 'Забагато спроб. Спробуйте за 15 хв / Liikaa yrityksiä.',
      });
      return;
    }

    let rawBody = '';
    try {
      rawBody = await readBody(req);
    } catch {
      sendJson(res, 400, { ok: false, error: 'Bad Request' });
      return;
    }

    const contentType = String(req.headers['content-type'] || '').toLowerCase();
    let password = '';
    let isForm = false;
    if (contentType.includes('application/json')) {
      try {
        const parsed = JSON.parse(rawBody || '{}');
        password = typeof parsed.password === 'string' ? parsed.password : '';
      } catch {
        sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
        return;
      }
    } else {
      isForm = true;
      const params = new URLSearchParams(rawBody);
      password = params.get('password') || '';
    }

    if (!verifyPassword(password)) {
      recordFailure(ip);
      if (isForm) {
        res.writeHead(401, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
        });
        res.end(renderLoginPage('Невірний пароль / Väärä salasana'));
      } else {
        sendJson(res, 401, { ok: false, error: 'Невірний пароль / Väärä salasana' });
      }
      return;
    }

    clearFailures(ip);
    const expMs = Date.now() + SESSION_TTL_MS;
    const token = signSession(expMs);
    const cookieHeader = buildCookieHeader(token, Math.floor(SESSION_TTL_MS / 1000), req);
    if (isForm) {
      res.writeHead(302, {
        Location: '/',
        'Set-Cookie': cookieHeader,
        'Cache-Control': 'no-store',
      });
      res.end();
    } else {
      sendJson(res, 200, { ok: true }, { 'Set-Cookie': cookieHeader });
    }
    return;
  }

  if (pathname === '/api/logout' && method === 'POST') {
    const cookieHeader = buildCookieHeader('', 0, req);
    sendJson(res, 200, { ok: true }, { 'Set-Cookie': cookieHeader });
    return;
  }

  if (pathname === '/logout' && method === 'GET') {
    const cookieHeader = buildCookieHeader('', 0, req);
    res.writeHead(302, {
      Location: '/login',
      'Set-Cookie': cookieHeader,
      'Cache-Control': 'no-store',
    });
    res.end();
    return;
  }

  // Require authentication for everything else when APP_PASSWORD is set
  if (APP_PASSWORD && !isAuthenticated(req)) {
    if (pathname.startsWith('/assets/') || pathname.startsWith('/api/')) {
      res.writeHead(401, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end('Unauthorized');
      return;
    }
    res.writeHead(302, {
      Location: '/login',
      'Cache-Control': 'no-store',
    });
    res.end();
    return;
  }

  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405);
    res.end('Method Not Allowed');
    return;
  }

  serveStaticFile(res, pathname);
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.error(
      `Port ${PORT} on ${HOST} is already in use (server may already be running).`
    );
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(
    `Hoitotyo Kortit server listening on http://${HOST}:${PORT} (auth: ${APP_PASSWORD ? 'enabled' : 'disabled'})`
  );
});
