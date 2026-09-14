import api from './axios';
import type { Report, ReportReason } from '../types/report';

export const createReport = async (listingId: string, reason: ReportReason, note?: string): Promise<void> => {
  await api.post('/api/reports', { listing_id: listingId, reason, note: note || undefined });
};

export const fetchReports = async (status: 'open' | 'resolved' = 'open'): Promise<Report[]> => {
  const { data } = await api.get<Report[]>('/api/reports', { params: { status } });
  return data;
};

export const resolveReport = async (id: string): Promise<void> => {
  await api.patch(`/api/reports/${id}/resolve`);
};
