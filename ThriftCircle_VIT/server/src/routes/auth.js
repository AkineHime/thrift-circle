import { Router } from 'express';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/User.js';
import { signToken } from '../utils/jwt.js';
import { cleanText } from '../utils/sanitize.js';
import { phoneSchema } from '../schemas/authSchemas.js';
import { requireAuth } from '../middleware/auth.js';
import { authLimiter, phoneLimiter } from '../middleware/rateLimiters.js';

const router = Router();
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const VIT_STUDENT_DOMAIN = 'vitstudent.ac.in';
const REG_NO_PATTERN = /\s([0-9]{2}[A-Za-z]{3}[0-9]{4})$/;

router.post('/google', authLimiter, async (req, res) => {
  const { credential } = req.body || {};
  if (!credential) return res.status(400).json({ error: 'Missing credential' });

  let payload;
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    payload = ticket.getPayload();
  } catch (err) {
    return res.status(401).json({ error: `Invalid token: ${err.message}` });
  }

  const googleId = payload.sub;
  const email = payload.email;
  const avatarUrl = payload.picture || null;

  const initialAdminEmail = process.env.INITIAL_ADMIN_EMAIL;
  const isDesignatedAdmin = Boolean(initialAdminEmail && email === initialAdminEmail);
  const existingUser = await User.findOne({ googleId });

  // Admin accounts (bootstrap or already-promoted) are exempt from the student
  // domain check — a supervisor/faculty email won't carry the vitstudent.ac.in hd claim.
  if (!isDesignatedAdmin && existingUser?.role !== 'admin' && payload.hd !== VIT_STUDENT_DOMAIN) {
    return res.status(403).json({ error: `Only ${VIT_STUDENT_DOMAIN} accounts are allowed` });
  }

  let name = payload.name || '';
  let regNo = null;
  if (name) {
    name = cleanText(name);
    const match = name.match(REG_NO_PATTERN);
    if (match) {
      regNo = match[1].toUpperCase();
      name = name.slice(0, match.index).trim();
    }
  }

  let user = existingUser;
  if (user) {
    user.name = name;
    user.avatarUrl = avatarUrl;
    if (regNo) user.regNo = regNo;
  } else {
    user = new User({ googleId, email, name, regNo, avatarUrl });
  }

  if (isDesignatedAdmin) {
    user.role = 'admin';
  }
  await user.save();

  const accessToken = signToken(user._id.toString());
  res.json({ access_token: accessToken, user: user.toPublicJSON() });
});

router.get('/me', requireAuth, async (req, res) => {
  res.json(req.user.toPublicJSON());
});

router.patch('/me/phone', requireAuth, phoneLimiter, async (req, res) => {
  const parsed = phoneSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: parsed.error.flatten().fieldErrors });
  }
  req.user.phoneNumber = parsed.data.phone_number;
  await req.user.save();
  res.json(req.user.toPublicJSON());
});

export default router;
