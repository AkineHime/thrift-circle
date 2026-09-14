import { z } from 'zod';

export const phoneSchema = z.object({
  phone_number: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
});
