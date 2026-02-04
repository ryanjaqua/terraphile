import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['suggestion', 'bug', 'praise'],
    required: true
  },
  message: {
    type: String,
    required: true
  },
  user: {
    displayName: String,
    email: String,
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  status: {
    type: String,
    enum: ['new', 'reviewed', 'resolved'],
    default: 'new'
  }
}, {
  timestamps: true
});

feedbackSchema.index({ status: 1 });

export default mongoose.model('Feedback', feedbackSchema);
