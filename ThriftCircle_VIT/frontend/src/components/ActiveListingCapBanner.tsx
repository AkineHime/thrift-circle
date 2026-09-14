const MAX_ACTIVE_LISTINGS = 5;

export const ActiveListingCapBanner = ({ activeCount }: { activeCount: number }) => {
  const atCap = activeCount >= MAX_ACTIVE_LISTINGS;

  return (
    <div className={`mb-6 flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold ${
      atCap ? 'border-amber-200 bg-amber-50 text-amber-800' : 'border-gray-200 bg-white text-gray-600'
    }`}>
      <span>{activeCount}/{MAX_ACTIVE_LISTINGS} active listings used</span>
      {atCap && <span>Mark one sold or archive it to post another</span>}
    </div>
  );
};
