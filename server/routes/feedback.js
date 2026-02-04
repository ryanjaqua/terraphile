import express from 'express';
import Feedback from '../models/Feedback.js';
import { auth, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Get all feedback (admin only)
router.get('/', auth, adminOnly, async (req, res) => {
  try {
    const feedback = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

// Submit feedback (any authenticated user)
router.post('/', auth, async (req, res) => {
  try {
    const { type, message } = req.body;

    const feedback = new Feedback({
      type,
      message,
      user: {
        displayName: req.user.displayName,
        email: req.user.email,
        userId: req.user._id
      },
      status: 'new'
    });

    await feedback.save();
    res.status(201).json(feedback);
  } catch (error) {
    console.error('Submit feedback error:', error);
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

// Update feedback status (admin only)
router.patch('/:id', auth, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;

    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update feedback' });
  }
});

// Delete feedback (admin only)
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);

    if (!feedback) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    res.json({ message: 'Feedback deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete feedback' });
  }
});

export default router;
