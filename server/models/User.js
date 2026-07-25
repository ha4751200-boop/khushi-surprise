import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  rememberMe: { type: Boolean, default: false },
  profile: {
    avatar: String,
    favoriteColor: String,
    bio: String,
  },
}, { timestamps: true });

userSchema.index({ phone: 1, email: 1 });

export default mongoose.model('User', userSchema);
