import 'dotenv/config';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

process.env.JWT_SECRET = 'test-secret';
process.env.GOOGLE_CLIENT_ID = 'test-client-id';
process.env.ALLOWED_ORIGINS = 'http://localhost:5173';
process.env.INITIAL_ADMIN_EMAIL = 'admin@vitstudent.ac.in';

const mongod = await MongoMemoryServer.create();
process.env.MONGODB_URI = mongod.getUri();
await mongoose.connect(process.env.MONGODB_URI);

const { default: request } = await import('supertest');
const { createApp } = await import('./src/app.js');
const { default: Category } = await import('./src/models/Category.js');
const { default: User } = await import('./src/models/User.js');
const { default: Listing } = await import('./src/models/Listing.js');
const { signToken } = await import('./src/utils/jwt.js');
const { purgeExpiredListings } = await import('./src/jobs/purge.js');

const app = createApp();

const category = await Category.create({ name: 'Books & Notes', slug: 'books', icon: '📚' });
await Category.create({ name: 'Electronics', slug: 'electronics', icon: '💻' });

const seller = await User.create({
  googleId: 'g-1', email: 'seller@vitstudent.ac.in', name: 'Seller Student',
  phoneNumber: '9876543210', regNo: '21BCE1234',
});
const buyer = await User.create({
  googleId: 'g-2', email: 'buyer@vitstudent.ac.in', name: 'Buyer Student',
  phoneNumber: '9123456780',
});
const sellerToken = signToken(seller._id.toString());
const buyerToken = signToken(buyer._id.toString());

console.log('--- categories ---');
let res = await request(app).get('/api/listings/categories');
assert.equal(res.status, 200);
assert.equal(res.body.length, 2);
console.log('OK: categories list');

console.log('--- create listing ---');
res = await request(app)
  .post('/api/listings')
  .set('Authorization', `Bearer ${sellerToken}`)
  .field('title', 'Study Table Lamp')
  .field('listing_type', 'sell')
  .field('price', '250')
  .field('category_id', category._id.toString())
  .field('contact_method', JSON.stringify({ type: 'whatsapp', value: '9876543210' }));
assert.equal(res.status, 201, JSON.stringify(res.body));
const listingId = res.body.id;
assert.equal(res.body.seller.contact_method.type, 'whatsapp');
console.log('OK: create listing with contact method');

console.log('--- 5-listing cap ---');
for (let i = 0; i < 4; i += 1) {
  const r = await request(app)
    .post('/api/listings')
    .set('Authorization', `Bearer ${sellerToken}`)
    .field('title', `Extra item ${i}`)
    .field('listing_type', 'sell')
    .field('category_id', category._id.toString())
    .field('contact_method', JSON.stringify({ type: 'email', value: 'seller@vitstudent.ac.in' }));
  assert.equal(r.status, 201, JSON.stringify(r.body));
}
res = await request(app)
  .post('/api/listings')
  .set('Authorization', `Bearer ${sellerToken}`)
  .field('title', 'One too many')
  .field('listing_type', 'sell')
  .field('category_id', category._id.toString())
  .field('contact_method', JSON.stringify({ type: 'email', value: 'seller@vitstudent.ac.in' }));
assert.equal(res.status, 403);
console.log('OK: 6th active listing rejected —', res.body.error);

console.log('--- public feed hides contact ---');
res = await request(app).get('/api/listings').query({ status: 'active' });
assert.equal(res.status, 200);
assert.equal(res.body.total, 5);
assert.equal(res.body.listings[0].seller.contact_method, undefined);
console.log('OK: feed omits contact_method for logged-out view');

console.log('--- detail view exposes contact only when authed ---');
res = await request(app).get(`/api/listings/${listingId}`);
assert.equal(res.body.seller.contact_method, undefined);
res = await request(app).get(`/api/listings/${listingId}`).set('Authorization', `Bearer ${buyerToken}`);
assert.equal(res.body.seller.contact_method.type, 'whatsapp');
console.log('OK: contact reveal gated correctly');

console.log('--- status transition to sold sets purgeAt ---');
res = await request(app)
  .patch(`/api/listings/${listingId}/status`)
  .set('Authorization', `Bearer ${sellerToken}`)
  .send({ status: 'sold' });
assert.equal(res.status, 200, JSON.stringify(res.body));
let stored = await Listing.findById(listingId);
assert.equal(stored.status, 'sold');
assert.ok(stored.purgeAt instanceof Date);
console.log('OK: sold listing has purgeAt set');

res = await request(app)
  .patch(`/api/listings/${listingId}/status`)
  .set('Authorization', `Bearer ${sellerToken}`)
  .send({ status: 'active' });
assert.equal(res.status, 422);
console.log('OK: sold is terminal —', res.body.error);

console.log('--- purge job removes due listings ---');
stored.purgeAt = new Date(Date.now() - 1000);
await stored.save();
const purgedCount = await purgeExpiredListings();
assert.ok(purgedCount >= 1);
const gone = await Listing.findById(listingId);
assert.equal(gone, null);
console.log('OK: purge job deleted the sold listing');

console.log('--- reports + admin ---');
const [otherListingId] = (await Listing.find({ seller: seller._id })).map((l) => l._id.toString());
res = await request(app)
  .post('/api/reports')
  .set('Authorization', `Bearer ${buyerToken}`)
  .send({ listing_id: otherListingId, reason: 'scam_or_fraud', note: 'Looked suspicious' });
assert.equal(res.status, 201, JSON.stringify(res.body));
console.log('OK: report created');

res = await request(app).get('/api/reports').set('Authorization', `Bearer ${buyerToken}`);
assert.equal(res.status, 403);
console.log('OK: non-admin blocked from reports queue');

res = await request(app)
  .post('/api/auth/google')
  .send({ credential: 'anything' });
assert.equal(res.status, 401);
console.log('OK: bogus Google credential rejected (expected, no live Google verification in this smoke test)');

console.log('\nAll smoke tests passed.');
await mongoose.disconnect();
await mongod.stop();
process.exit(0);
