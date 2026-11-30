import crypto from 'crypto';

const DEFAULT_SECRET = 'udyamsathi-sih26092-local-dev-hmac-secret-2026';

function getSecret() {
  return process.env.ADMIN_TOKEN_SECRET || DEFAULT_SECRET;
}

/**
 * Helmet-style security response headers for API endpoints
 */
export function securityHeaders(_req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(self), camera=(), microphone=()');
  next();
}

/**
 * Sliding-window in-memory rate limiter for public API protection
 */
export function createRateLimiter({ windowMs = 60_000, max = 240 } = {}) {
  const buckets = new Map();

  // Periodic cleanup to prevent memory growth
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of buckets.entries()) {
      if (now - entry.windowStart > windowMs) {
        buckets.delete(key);
      }
    }
  }, windowMs).unref();

  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress || 'local';
    const key = `${ip}:${req.baseUrl || ''}`;
    const now = Date.now();
    const record = buckets.get(key);

    if (!record || now - record.windowStart > windowMs) {
      buckets.set(key, { windowStart: now, count: 1 });
      return next();
    }

    record.count += 1;
    if (record.count > max) {
      return res.status(429).json({
        success: false,
        message: 'Too many requests. Please wait a moment and try again.'
      });
    }
    return next();
  };
}

/**
 * Issue signed HMAC-SHA256 stateless Admin session token (8h expiry)
 */
export function signAdminToken(payload = { role: 'admin', actor: 'Admin Officer' }) {
  const exp = Date.now() + 8 * 60 * 60 * 1000;
  const body = Buffer.from(JSON.stringify({ ...payload, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(body).digest('base64url');
  return `${body}.${sig}`;
}

/**
 * Timing-safe HMAC token verification
 */
export function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;

  const expected = crypto.createHmac('sha256', getSecret()).update(body).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Express middleware enforcing authenticated Admin Bearer token on write routes
 */
export function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
  const session = verifyAdminToken(token);

  if (!session) {
    return res.status(401).json({
      success: false,
      code: 'ADMIN_AUTH_REQUIRED',
      message: 'Valid Admin authentication token is required for database modifications.'
    });
  }

  req.adminUser = session;
  return next();
}
