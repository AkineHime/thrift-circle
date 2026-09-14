import type { Listing } from './listing';

export type ReportReason = 'prohibited_item' | 'scam_or_fraud' | 'misleading' | 'inappropriate' | 'other';
export type ReportStatus = 'open' | 'resolved';

export interface Report {
  id: string;
  listing_id: string;
  listing?: Listing;
  reported_by: { id: string; name: string; email: string } | string;
  reason: ReportReason;
  note: string | null;
  status: ReportStatus;
  created_at: string;
}

export const REPORT_REASONS: { value: ReportReason; label: string }[] = [
  { value: 'prohibited_item', label: 'Prohibited or unsafe item' },
  { value: 'scam_or_fraud', label: 'Looks like a scam or fraud' },
  { value: 'misleading', label: 'Misleading description or photos' },
  { value: 'inappropriate', label: 'Inappropriate content' },
  { value: 'other', label: 'Something else' },
];
