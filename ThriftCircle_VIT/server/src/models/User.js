import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  googleId: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  regNo: { type: String, default: null },
  phoneNumber: { type: String, default: null },
  avatarUrl: { type: String, default: null },
  role: { type: String, enum: ['admin', 'user'], default: 'user' },
}, { timestamps: { createdAt: 'createdAt', updatedAt: false } });

userSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    id: this._id.toString(),
    google_id: this.googleId,
    email: this.email,
    name: this.name,
    reg_no: this.regNo,
    phone_number: this.phoneNumber,
    avatar_url: this.avatarUrl,
    role: this.role,
    created_at: this.createdAt ? this.createdAt.toISOString() : null,
  };
};

export default mongoose.model('User', userSchema);
