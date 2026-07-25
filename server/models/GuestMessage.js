import mongoose from 'mongoose';

const guestMessageSchema = new mongoose.Schema({
  name: { type: String, trim: true, required: true },
  message: { type: String, trim: true, required: true, maxlength: 500 },
  category: { type: String, default: 'wish' },
  approved: { type: Boolean, default: true },
}, { timestamps: true });

guestMessageSchema.index({ createdAt: -1 });

export default mongoose.model('GuestMessage', guestMessageSchema);
