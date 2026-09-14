import 'dotenv/config';
import mongoose from 'mongoose';
import Category from '../models/Category.js';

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

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  for (const category of CATEGORIES) {
    await Category.findOneAndUpdate(
      { slug: category.slug },
      category,
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }

  console.log(`Seeded ${CATEGORIES.length} categories`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
