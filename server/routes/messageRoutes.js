import express from 'express';
import { body, validationResult } from 'express-validator';
import { createMessage, getMessages } from '../controllers/messageController.js';

const router = express.Router();

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

router.get('/', getMessages);
router.post('/', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('message').trim().notEmpty().withMessage('Message is required'),
  handleValidationErrors,
], createMessage);

export default router;
