import GuestMessage from '../models/GuestMessage.js';

export const createMessage = async (req, res, next) => {
  try {
    const { name, message, category } = req.body;

    if (!name || !message) {
      return res.status(400).json({ success: false, message: 'Name and message are required.' });
    }

    const createdMessage = await GuestMessage.create({ name, message, category: category || 'wish' });
    res.status(201).json({ success: true, data: createdMessage });
  } catch (error) {
    next(error);
  }
};

export const getMessages = async (req, res, next) => {
  try {
    const messages = await GuestMessage.find({ approved: true }).sort({ createdAt: -1 }).limit(20);
    res.json({ success: true, data: messages });
  } catch (error) {
    next(error);
  }
};
