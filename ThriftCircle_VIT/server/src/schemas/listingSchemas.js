import { z } from 'zod';

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid id');

export const contactMethodSchema = z.object({
  type: z.enum(['email', 'phone', 'whatsapp', 'instagram']),
  value: z.string().min(1).max(120),
});

export const createListingSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().max(2000).optional().nullable(),
  price: z.coerce.number().min(0).optional().nullable(),
  listing_type: z.enum(['sell', 'free']),
  condition: z.enum(['new', 'like_new', 'good', 'fair', 'poor']).optional().nullable(),
  category_id: objectId,
  contact_method: contactMethodSchema,
});

export const updateListingSchema = createListingSchema.partial().extend({
  title: z.string().min(3).max(120).optional(),
  category_id: objectId.optional(),
});

export const listingFilterSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  per_page: z.coerce.number().int().min(1).max(100).default(20),
  category_id: objectId.optional(),
  listing_type: z.enum(['sell', 'free']).optional(),
  min_price: z.coerce.number().optional(),
  max_price: z.coerce.number().optional(),
  q: z.string().optional(),
  status: z.enum(['active', 'reserved', 'sold', 'archived']).default('active'),
});

export const statusUpdateSchema = z.object({
  status: z.enum(['active', 'reserved', 'sold', 'archived']),
});
