import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  listing: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reason: {
    type: String,
    enum: ['prohibited_item', 'scam_or_fraud', 'misleading', 'inappropriate', 'other'],
    required: true,
  },
  note: { type: String, default: null, maxlength: 500 },
  status: { type: String, enum: ['open', 'resolved'], default: 'open', index: true },
}, { timestamps: { createdAt: 'createdAt', updatedAt: false } });

reportSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    listing_id: this.listing._id ? this.listing._id.toString() : this.listing.toString(),
    listing: this.listing && this.listing.title ? this.listing.toPublicJSON() : undefined,
    reported_by: this.reportedBy && this.reportedBy.name
      ? { id: this.reportedBy._id.toString(), name: this.reportedBy.name, email: this.reportedBy.email }
      : this.reportedBy.toString(),
    reason: this.reason,
    note: this.note,
    status: this.status,
    created_at: this.createdAt ? this.createdAt.toISOString() : null,
  };
};

export default mongoose.model('Report', reportSchema);
