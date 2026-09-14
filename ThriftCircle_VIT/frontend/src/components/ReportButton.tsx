import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Flag } from 'lucide-react';
import { createReport } from '../api/reports';
import { REPORT_REASONS } from '../types/report';
import type { ReportReason } from '../types/report';
import { useToast } from '../context/ToastContext';
import { parseApiError } from '../utils/errors';

export const ReportButton = ({ listingId }: { listingId: string }) => {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<ReportReason>('prohibited_item');
  const [note, setNote] = useState('');
  const { showToast } = useToast();

  const mutation = useMutation({
    mutationFn: () => createReport(listingId, reason, note.trim() || undefined),
    onSuccess: () => {
      showToast('Thanks — our admins will take a look.', 'success');
      setOpen(false);
      setNote('');
    },
    onError: (err) => showToast(parseApiError(err), 'error'),
  });

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-red-600 transition"
      >
        <Flag className="h-3.5 w-3.5" strokeWidth={2} /> Report this listing
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="mb-4 text-lg font-bold text-gray-900">Report this listing</h3>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value as ReportReason)}
              className="mb-3 w-full rounded-lg border border-gray-300 p-2.5 text-sm bg-white"
            >
              {REPORT_REASONS.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={500}
              rows={3}
              placeholder="Anything else admins should know? (optional)"
              className="mb-4 w-full rounded-lg border border-gray-300 p-2.5 text-sm resize-none"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex-1 rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={mutation.isPending}
                onClick={() => mutation.mutate()}
                className="flex-1 rounded-lg bg-red-600 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {mutation.isPending ? 'Sending...' : 'Submit report'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
