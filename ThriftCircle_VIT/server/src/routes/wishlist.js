import { Router } from 'express';
import Wishlist from '../models/Wishlist.js';
import { requireAuth } from '../middleware/auth.js';
import { wishlistLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.get('/', requireAuth, async (req, res) => {
  const entries = await Wishlist.find({ user: req.user._id }).populate({
    path: 'listing',
    populate: ['category', 'seller'],
  });

  const ownListings = [];
  const otherListings = [];
  for (const entry of entries) {
    if (!entry.listing) continue;
    const isOwn = String(entry.listing.seller._id) === String(req.user._id);
    const data = entry.listing.toPublicJSON({ includeSeller: true, includeContact: true });
    (isOwn ? ownListings : otherListings).push(data);
  }

  res.json({ own_listings: ownListings, other_listings: otherListings });
});

router.get('/ids', requireAuth, async (req, res) => {
  const entries = await Wishlist.find({ user: req.user._id }).select('listing');
  res.json({ wishlist_ids: entries.map((e) => e.listing.toString()) });
});

router.post('/', requireAuth, wishlistLimiter, async (req, res) => {
  const { listing_id: listingId } = req.body || {};
  if (!listingId) return res.status(400).json({ error: 'listing_id is required' });
  try {
    await Wishlist.create({ user: req.user._id, listing: listingId });
    res.status(201).json({ ok: true });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: 'Already in wishlist' });
    res.status(404).json({ error: 'Listing not found' });
  }
});

router.delete('/:listingId', requireAuth, wishlistLimiter, async (req, res) => {
  const result = await Wishlist.findOneAndDelete({ user: req.user._id, listing: req.params.listingId });
  if (!result) return res.status(404).json({ error: 'Not in wishlist' });
  res.status(204).end();
});

export default router;
