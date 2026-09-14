import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';
import { schedulePurgeJob } from './jobs/purge.js';

const PORT = process.env.PORT || 5000;

await connectDB();
schedulePurgeJob();

const app = createApp();
app.listen(PORT, () => {
  console.log(`ThriftCircle server listening on port ${PORT}`);
});
