import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../context/ToastContext';
import { Header } from '../components/Header';
import { parseApiError } from '../utils/errors';

export const ProfilePage = () => {
  const { user, updatePhone } = useAuth();
  const { showToast } = useToast();
  
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditingPhone, setIsEditingPhone] = useState(false);

  useEffect(() => {
    if (user?.phone_number) {
      setPhone(user.phone_number);
      setIsEditingPhone(false);
    } else {
      setIsEditingPhone(true);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Please enter a valid 10-digit Indian phone number.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await updatePhone(phone);
      showToast('Phone number updated successfully!', 'success');
      setIsEditingPhone(false);
    } catch (err: any) {
      setError(parseApiError(err) || 'Failed to update phone number.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#f5ebff] flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-2xl">
        <div className="mb-6">
          <Link to="/listings" className="text-sm font-medium text-primary-600 hover:text-primary-800 flex items-center gap-1 w-fit">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Browse Listings
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-100 flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-3xl font-bold mb-4">
              {user.name.charAt(0)}
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
            <p className="text-gray-500">{user.email}</p>
            {user.reg_no && (
              <p className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                {user.reg_no}
              </p>
            )}
          </div>
          
          <div className="p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Edit Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                {isEditingPhone ? (
                  <div className="relative flex items-center gap-3">
                    <div className="relative flex-grow shadow-sm">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                        <span className="text-gray-500 font-medium">+91</span>
                      </div>
                      <input
                        type="tel"
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="9876543210"
                        className="block w-full rounded-xl border-gray-200 bg-gray-50 pl-12 py-3 text-gray-900 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/10 sm:text-sm transition-all duration-200 outline-none"
                        autoFocus
                      />
                    </div>
                    {user?.phone_number && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingPhone(false);
                          setPhone(user.phone_number || '');
                          setError(null);
                        }}
                        className="px-4 py-3 text-sm font-bold text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 hover:text-gray-900 transition-colors whitespace-nowrap"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span className="text-gray-700 font-medium">+91 {phone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsEditingPhone(true)}
                      className="text-sm font-medium text-primary-600 hover:text-primary-700"
                    >
                      Edit
                    </button>
                  </div>
                )}
                <p className="mt-2 text-xs text-gray-500">
                  Required to create listings. Only shared with buyers.
                </p>
                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
              </div>
              
              {isEditingPhone && (
                <div className="pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting || phone === (user.phone_number || '') || phone.length !== 10}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};
