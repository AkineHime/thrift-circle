import { Router } from 'express';
import User from '../models/User.js';
import Listing from '../models/Listing.js';
import { requireAuth } from '../middleware/auth.js';
import { adminOnly } from '../middleware/adminOnly.js';
import { deleteListingImage } from '../utils/images.js';

const router = Router();

router.use(requireAuth, adminOnly);

router.get('/users', async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users.map((u) => u.toPublicJSON()));
});

router.patch('/users/role', async (req, res) => {
  const { email, role } = req.body || {};
  if (!email || !['admin', 'user'].includes(role)) {
    return res.status(422).json({ error: 'email and a valid role are required' });
  }
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ error: 'No user with that email has signed in yet' });
  if (String(user._id) === String(req.user._id) && role === 'user') {
    return res.status(403).json({ error: 'You cannot demote yourself' });
  }
  user.role = role;
  await user.save();
  res.json(user.toPublicJSON());
});

router.delete('/listings/:id', async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });
  await Promise.all(listing.images.map((url) => deleteListingImage(url)));
  await listing.deleteOne();
  res.status(204).end();
});

export default router;
