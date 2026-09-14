import { Router } from 'express';
import Report from '../models/Report.js';
import Listing from '../models/Listing.js';
import { requireAuth } from '../middleware/auth.js';
import { adminOnly } from '../middleware/adminOnly.js';
import { reportLimiter } from '../middleware/rateLimiters.js';
import { createReportSchema } from '../schemas/reportSchemas.js';
import { cleanText } from '../utils/sanitize.js';

const router = Router();

router.post('/', requireAuth, reportLimiter, async (req, res) => {
  const parsed = createReportSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: parsed.error.flatten().fieldErrors });
  }

  const listing = await Listing.findById(parsed.data.listing_id);
  if (!listing) return res.status(404).json({ error: 'Listing not found' });

  const report = await Report.create({
    listing: listing._id,
    reportedBy: req.user._id,
    reason: parsed.data.reason,
    note: parsed.data.note ? cleanText(parsed.data.note) : null,
  });

  res.status(201).json({ id: report._id.toString(), status: report.status });
});

router.get('/', requireAuth, adminOnly, async (req, res) => {
  const status = req.query.status === 'resolved' ? 'resolved' : 'open';
  const reports = await Report.find({ status })
    .populate('listing')
    .populate('reportedBy')
    .sort({ createdAt: -1 });
  res.json(reports.map((r) => r.toPublicJSON()));
});

router.patch('/:id/resolve', requireAuth, adminOnly, async (req, res) => {
  const report = await Report.findById(req.params.id);
  if (!report) return res.status(404).json({ error: 'Report not found' });
  report.status = 'resolved';
  await report.save();
  res.json({ id: report._id.toString(), status: report.status });
});

export default router;
