import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (user) => jwt.sign({ id: user._id, phone: user.phone }, process.env.JWT_SECRET || 'khushi-secret', { expiresIn: '7d' });

export const register = async (req, res, next) => {
  try {
    const { name, phone, email, password, rememberMe } = req.body;

    if (!name || !phone || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, phone, email, and password are required.' });
    }

    const existing = await User.findOne({ $or: [{ phone }, { email }] });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Phone or email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, phone, email, password: hashedPassword, rememberMe });

    res.status(201).json({ success: true, token: signToken(user), user: { id: user._id, name: user.name, phone: user.phone, email: user.email } });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { phone, password } = req.body;
    if (!phone || !password) {
      return res.status(400).json({ success: false, message: 'Phone and password are required.' });
    }

    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid phone or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid phone or password.' });
    }

    res.json({ success: true, token: signToken(user), user: { id: user._id, name: user.name, phone: user.phone, email: user.email } });
  } catch (error) {
    next(error);
  }
};
