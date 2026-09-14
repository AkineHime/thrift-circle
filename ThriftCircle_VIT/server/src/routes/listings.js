import { Router } from 'express';
import multer from 'multer';
import Listing from '../models/Listing.js';
import Category from '../models/Category.js';
import { requireAuth, optionalAuth } from '../middleware/auth.js';
import { createListingLimiter, updateListingLimiter } from '../middleware/rateLimiters.js';
import { createListingSchema, updateListingSchema, listingFilterSchema, statusUpdateSchema } from '../schemas/listingSchemas.js';
import { cleanText } from '../utils/sanitize.js';
import { uploadListingImage, deleteListingImage } from '../utils/images.js';
import { endOfDayIST } from '../utils/time.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 } });

const MAX_IMAGES_PER_LISTING = 4;
const MAX_ACTIVE_LISTINGS = 5;

const TRANSITIONS = {
  active: ['reserved', 'sold', 'archived'],
  reserved: ['active', 'sold', 'archived'],
  sold: [],
  archived: ['active'],
};

router.get('/categories', async (_req, res) => {
  const categories = await Category.find().sort({ name: 1 });
  res.json(categories.map((c) => c.toPublicJSON()));
});

router.get('/my', requireAuth, async (req, res) => {
  const listings = await Listing.find({ seller: req.user._id })
    .populate('category')
    .populate('seller')
    .sort({ createdAt: -1 });
  res.json(listings.map((l) => l.toPublicJSON({ includeSeller: true, includeContact: true })));
});

router.get('/', optionalAuth, async (req, res) => {
  const parsed = listingFilterSchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(422).json({ error: parsed.error.flatten().fieldErrors });
  }
  const { page, per_page: perPage, category_id: categoryId, listing_type: listingType, min_price: minPrice, max_price: maxPrice, q, status } = parsed.data;

  const filter = { status };
  if (categoryId) filter.category = categoryId;
  if (listingType) filter.listingType = listingType;
  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (minPrice !== undefined) filter.price.$gte = minPrice;
    if (maxPrice !== undefined) filter.price.$lte = maxPrice;
  }
  if (q) filter.$text = { $search: q };

  const total = await Listing.countDocuments(filter);
  const projection = q ? { score: { $meta: 'textScore' } } : null;
  const listings = await Listing.find(filter, projection)
    .populate('category')
    .populate('seller')
    .sort(q ? { score: { $meta: 'textScore' } } : { createdAt: -1 })
    .skip((page - 1) * perPage)
    .limit(perPage);

  const pages = Math.max(1, Math.ceil(total / perPage));
  res.json({
    listings: listings.map((l) => l.toPublicJSON({ includeSeller: true, includeContact: false })),
    total,
    page,
    per_page: perPage,
    pages,
    has_next: page < pages,
    has_prev: page > 1,
  });
});

router.get('/:id', optionalAuth, async (req, res) => {
  const listing = await Listing.findById(req.params.id).populate('category').populate('seller');
  if (!listing) return res.status(404).json({ error: 'Listing not found' });
  res.json(listing.toPublicJSON({ includeSeller: true, includeContact: Boolean(req.user) }));
});

router.post('/', requireAuth, createListingLimiter, upload.array('images', MAX_IMAGES_PER_LISTING), async (req, res) => {
  if (!req.user.phoneNumber) {
    return res.status(403).json({ error: 'Add a phone number before posting a listing' });
  }

  const activeCount = await Listing.countDocuments({ seller: req.user._id, status: 'active' });
  if (activeCount >= MAX_ACTIVE_LISTINGS) {
    return res.status(403).json({ error: `You can have at most ${MAX_ACTIVE_LISTINGS} active listings at a time` });
  }

  const body = { ...req.body };
  if (typeof body.contact_method === 'string') {
    try { body.contact_method = JSON.parse(body.contact_method); } catch { /* leave as-is, will fail validation */ }
  }
  const parsed = createListingSchema.safeParse(body);
  if (!parsed.success) {
    return res.status(422).json({ error: parsed.error.flatten().fieldErrors });
  }

  const category = await Category.findById(parsed.data.category_id);
  if (!category) return res.status(422).json({ error: 'Invalid category' });

  const title = cleanText(parsed.data.title);
  if (!title) return res.status(422).json({ error: 'Title cannot be blank' });
  const description = parsed.data.description ? cleanText(parsed.data.description) : null;

  const files = req.files || [];
  const images = [];
  for (const file of files) {
    images.push(await uploadListingImage(file.buffer));
  }

  const listing = await Listing.create({
    seller: req.user._id,
    category: category._id,
    title,
    description,
    price: parsed.data.price ?? null,
    listingType: parsed.data.listing_type,
    condition: parsed.data.condition ?? null,
    images,
    contactMethod: parsed.data.contact_method,
  });

  await listing.populate('category');
  await listing.populate('seller');
  res.status(201).json(listing.toPublicJSON({ includeSeller: true, includeContact: true }));
});

router.put('/:id', requireAuth, updateListingLimiter, async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });
  if (String(listing.seller) !== String(req.user._id)) {
    return res.status(403).json({ error: 'Not your listing' });
  }

  const parsed = updateListingSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: parsed.error.flatten().fieldErrors });
  }

  if (parsed.data.category_id) {
    const category = await Category.findById(parsed.data.category_id);
    if (!category) return res.status(422).json({ error: 'Invalid category' });
    listing.category = category._id;
  }
  if (parsed.data.title !== undefined) listing.title = cleanText(parsed.data.title);
  if (parsed.data.description !== undefined) listing.description = parsed.data.description ? cleanText(parsed.data.description) : null;
  if (parsed.data.price !== undefined) listing.price = parsed.data.price;
  if (parsed.data.listing_type !== undefined) listing.listingType = parsed.data.listing_type;
  if (parsed.data.condition !== undefined) listing.condition = parsed.data.condition;
  if (parsed.data.contact_method !== undefined) listing.contactMethod = parsed.data.contact_method;

  await listing.save();
  await listing.populate('category');
  await listing.populate('seller');
  res.json(listing.toPublicJSON({ includeSeller: true, includeContact: true }));
});

router.patch('/:id/status', requireAuth, async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });
  if (String(listing.seller) !== String(req.user._id)) {
    return res.status(403).json({ error: 'Not your listing' });
  }

  const parsed = statusUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: parsed.error.flatten().fieldErrors });
  }

  const nextStatus = parsed.data.status;
  const allowed = TRANSITIONS[listing.status] || [];
  if (!allowed.includes(nextStatus)) {
    return res.status(422).json({ error: `Cannot move a ${listing.status} listing to ${nextStatus}` });
  }

  if (nextStatus === 'active' && listing.status === 'archived') {
    const activeCount = await Listing.countDocuments({ seller: req.user._id, status: 'active' });
    if (activeCount >= MAX_ACTIVE_LISTINGS) {
      return res.status(403).json({ error: `You can have at most ${MAX_ACTIVE_LISTINGS} active listings at a time` });
    }
  }

  listing.status = nextStatus;
  listing.purgeAt = (nextStatus === 'sold' || nextStatus === 'archived') ? endOfDayIST() : null;
  await listing.save();
  await listing.populate('category');
  await listing.populate('seller');
  res.json(listing.toPublicJSON({ includeSeller: true, includeContact: true }));
});

router.delete('/:id', requireAuth, async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });
  if (String(listing.seller) !== String(req.user._id)) {
    return res.status(403).json({ error: 'Not your listing' });
  }
  await Promise.all(listing.images.map((url) => deleteListingImage(url)));
  await listing.deleteOne();
  res.status(204).end();
});

export default router;
