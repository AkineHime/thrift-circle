import mongoose from 'mongoose';

const contactMethodSchema = new mongoose.Schema({
  type: { type: String, enum: ['email', 'phone', 'whatsapp', 'instagram'], required: true },
  value: { type: String, required: true },
}, { _id: false });

const listingSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  title: { type: String, required: true, minlength: 3, maxlength: 120 },
  description: { type: String, default: null, maxlength: 2000 },
  price: { type: Number, default: null, min: 0 },
  listingType: { type: String, enum: ['sell', 'free'], required: true },
  condition: { type: String, enum: ['new', 'like_new', 'good', 'fair', 'poor'], default: null },
  status: { type: String, enum: ['active', 'reserved', 'sold', 'archived'], default: 'active', index: true },
  images: { type: [String], default: [] },
  contactMethod: { type: contactMethodSchema, required: true },
  purgeAt: { type: Date, default: null, index: true },
}, { timestamps: { createdAt: 'createdAt', updatedAt: false } });

listingSchema.index({ title: 'text', description: 'text' });

listingSchema.methods.toPublicJSON = function toPublicJSON({ includeSeller = false, includeContact = false } = {}) {
  const data = {
    id: this._id.toString(),
    seller_id: this.seller._id ? this.seller._id.toString() : this.seller.toString(),
    category_id: this.category._id ? this.category._id.toString() : this.category.toString(),
    category: this.category && this.category.name ? this.category.toPublicJSON() : null,
    title: this.title,
    description: this.description,
    price: this.price,
    listing_type: this.listingType,
    condition: this.condition,
    status: this.status,
    image_urls: this.images,
    created_at: this.createdAt ? this.createdAt.toISOString() : null,
  };

  if (includeSeller && this.seller && this.seller.name) {
    const sellerData = {
      id: this.seller._id.toString(),
      name: this.seller.name,
      avatar_url: this.seller.avatarUrl,
      reg_no: this.seller.regNo,
    };
    if (includeContact) {
      sellerData.contact_method = this.contactMethod;
    }
    data.seller = sellerData;
  }

  return data;
};

export default mongoose.model('Listing', listingSchema);
