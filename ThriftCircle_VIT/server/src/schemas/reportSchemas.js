import { z } from 'zod';

export const createReportSchema = z.object({
  listing_id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid id'),
  reason: z.enum(['prohibited_item', 'scam_or_fraud', 'misleading', 'inappropriate', 'other']),
  note: z.string().max(500).optional().nullable(),
});
