import 'dotenv/config';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

// Temporary in-memory Mongo — this network's DNS resolver blocks the SRV
// lookup MongoDB Atlas's connection string needs (mongodb+srv://...), so the
// real Atlas cluster in .env can't be reached from here. See chat for the fix.
process.env.JWT_SECRET = process.env.JWT_SECRET || 'dev-demo-secret';
process.env.ALLOWED_ORIGINS = 'http://localhost:5173';

const mongod = await MongoMemoryServer.create();
process.env.MONGODB_URI = mongod.getUri();
await mongoose.connect(process.env.MONGODB_URI);

const { default: Category } = await import('./src/models/Category.js');
const { default: User } = await import('./src/models/User.js');
const { default: Listing } = await import('./src/models/Listing.js');
const { createApp } = await import('./src/app.js');
const { schedulePurgeJob } = await import('./src/jobs/purge.js');

const CATEGORIES = [
  { name: 'Books & Notes', slug: 'books', icon: '📚' },
  { name: 'Electronics', slug: 'electronics', icon: '💻' },
  { name: 'Video Games', slug: 'video-games', icon: '🎮' },
  { name: 'Clothes & Fashion', slug: 'clothes', icon: '👕' },
  { name: 'Household Items', slug: 'household', icon: '🏠' },
  { name: 'Kitchen Items', slug: 'kitchen', icon: '🍳' },
  { name: 'Tools & General Use', slug: 'tools', icon: '🔧' },
  { name: 'Sports & Fitness', slug: 'sports', icon: '🏋️' },
  { name: 'Cycles & Vehicles', slug: 'vehicles', icon: '🚲' },
  { name: 'Furniture', slug: 'furniture', icon: '🛋️' },
  { name: 'Food & Groceries', slug: 'food', icon: '🍱' },
  { name: 'Other', slug: 'other', icon: '📦' },
];
const categories = await Category.insertMany(CATEGORIES);

const seller = await User.create({
  googleId: 'demo-seller', email: 'seller@vitstudent.ac.in', name: 'Asha Student',
  phoneNumber: '9876543210', regNo: '22BCE1234',
});

const SAMPLE = [
  { title: 'Engineering Physics Textbook (1st yr)', price: 250, category: categories[0]._id, condition: 'good', contactMethod: { type: 'whatsapp', value: '9876543210' } },
  { title: 'Study Table Lamp', price: 180, category: categories[4]._id, condition: 'like_new', contactMethod: { type: 'email', value: 'seller@vitstudent.ac.in' } },
  { title: 'Hercules Cycle', price: 1500, category: categories[8]._id, condition: 'good', contactMethod: { type: 'phone', value: '9876543210' } },
  { title: 'Mechanical Keyboard', price: 900, category: categories[1]._id, condition: 'like_new', contactMethod: { type: 'instagram', value: '@asha.codes' } },
  { title: 'PS4 Controller', price: 1200, category: categories[2]._id, condition: 'good', contactMethod: { type: 'whatsapp', value: '9876543210' } },
];
for (const item of SAMPLE) {
  await Listing.create({
    seller: seller._id, category: item.category, title: item.title,
    description: 'Sample listing for local demo purposes.',
    price: item.price, listingType: 'sell', condition: item.condition,
    images: [], contactMethod: item.contactMethod,
  });
}

schedulePurgeJob();
createApp().listen(5000, () => console.log('Demo server (in-memory Mongo) on http://localhost:5000'));
