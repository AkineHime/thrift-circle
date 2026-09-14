import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Header } from '../components/Header';
import { fetchReports, resolveReport } from '../api/reports';
import { removeListing, setUserRole } from '../api/admin';
import { REPORT_REASONS } from '../types/report';
import { useToast } from '../context/ToastContext';
import { parseApiError } from '../utils/errors';

export const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [promoteEmail, setPromoteEmail] = useState('');

  const { data: reports, isLoading } = useQuery({
    queryKey: ['admin-reports'],
    queryFn: () => fetchReports('open'),
  });

  const resolveMutation = useMutation({
    mutationFn: resolveReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-reports'] });
      showToast('Report resolved', 'success');
    },
    onError: (err) => showToast(parseApiError(err), 'error'),
  });

  const removeMutation = useMutation({
    mutationFn: removeListing,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-reports'] });
      showToast('Listing removed', 'success');
    },
    onError: (err) => showToast(parseApiError(err), 'error'),
  });

  const promoteMutation = useMutation({
    mutationFn: () => setUserRole(promoteEmail.trim(), 'admin'),
    onSuccess: (user) => {
      showToast(`${user.name} is now an admin`, 'success');
      setPromoteEmail('');
    },
    onError: (err) => showToast(parseApiError(err), 'error'),
  });

  return (
    <div className="min-h-screen bg-[#f5ebff] flex flex-col">
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-4">
          <button
            onClick={() => navigate('/listings')}
            className="flex items-center text-sm font-bold text-gray-500 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Admin</h1>
        </div>

        <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-3 text-lg font-bold text-gray-900">Grant admin access</h2>
          <div className="flex gap-2">
            <input
              type="email"
              value={promoteEmail}
              onChange={(e) => setPromoteEmail(e.target.value)}
              placeholder="student@vitstudent.ac.in"
              className="flex-1 rounded-lg border border-gray-300 p-2.5 text-sm"
            />
            <button
              disabled={!promoteEmail || promoteMutation.isPending}
              onClick={() => promoteMutation.mutate()}
              className="rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-primary-700 disabled:opacity-50"
            >
              Make admin
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-400">The person must have signed in at least once with this email.</p>
        </section>

        <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-gray-900">Open reports</h2>
          {isLoading ? (
            <p className="text-sm text-gray-400">Loading...</p>
          ) : !reports?.length ? (
            <p className="text-sm text-gray-400">No open reports. All clear.</p>
          ) : (
            <div className="divide-y divide-gray-100">
              {reports.map((report) => (
                <div key={report.id} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-bold text-gray-900">{report.listing?.title || 'Listing removed'}</p>
                    <p className="text-sm text-gray-500">
                      {REPORT_REASONS.find((r) => r.value === report.reason)?.label}
                      {report.note && ` — "${report.note}"`}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {report.listing_id && (
                      <button
                        onClick={() => removeMutation.mutate(report.listing_id)}
                        className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                      >
                        Remove listing
                      </button>
                    )}
                    <button
                      onClick={() => resolveMutation.mutate(report.id)}
                      className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-200"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
