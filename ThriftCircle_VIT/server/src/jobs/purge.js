import cron from 'node-cron';
import Listing from '../models/Listing.js';
import { deleteListingImage } from '../utils/images.js';

export async function purgeExpiredListings() {
  const due = await Listing.find({
    status: { $in: ['sold', 'archived'] },
    purgeAt: { $lte: new Date() },
  });

  for (const listing of due) {
    await Promise.all(listing.images.map((url) => deleteListingImage(url)));
    await listing.deleteOne();
  }

  if (due.length) console.log(`Purged ${due.length} sold/archived listing(s)`);
  return due.length;
}

export function schedulePurgeJob() {
  // Runs daily at 00:00 IST (18:30 UTC the previous day).
  cron.schedule('30 18 * * *', () => {
    purgeExpiredListings().catch((err) => console.error('Purge job failed', err));
  }, { timezone: 'UTC' });
}
