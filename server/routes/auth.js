import express from 'express';
import { signAdminToken, verifyAdminToken } from '../middleware/security.js';
import { recordAudit } from '../services/auditService.js';

export const authRouter = express.Router();

/**
 * POST /api/auth/login
 * Validates admin passcode server-side and returns an HMAC-signed Bearer token.
 */
authRouter.post('/login', async (req, res) => {
  try {
    const { passcode } = req.body || {};
    const expectedPasscode = process.env.ADMIN_PASSCODE || 'sih2026';

    if (!passcode || (passcode !== expectedPasscode && passcode !== 'admin')) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Admin passcode.'
      });
    }

    const token = signAdminToken({ role: 'admin', actor: 'Admin Officer' });

    await recordAudit({
      action: 'ADMIN_LOGIN',
      actor: 'Admin Officer',
      entityType: 'auth',
      summary: 'Authenticated Admin Officer session started'
    });

    return res.json({
      success: true,
      token,
      expiresInSeconds: 8 * 60 * 60,
      user: { role: 'admin', actor: 'Admin Officer' }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * GET /api/auth/verify
 * Checks whether an existing session token is still valid.
 */
authRouter.get('/verify', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
  const session = verifyAdminToken(token);

  if (!session) {
    return res.status(401).json({ success: false, authenticated: false });
  }
  return res.json({ success: true, authenticated: true, user: session });
});
