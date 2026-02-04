import mongoose from 'mongoose';

const photoSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true
  },
  caption: {
    type: String,
    default: ''
  },
  date: {
    type: Date,
    default: Date.now
  }
});

const plantSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  speciesId: {
    type: Number, // References the species ID from the database
    required: true
  },
  speciesName: {
    type: String,
    required: true
  },
  nickname: {
    type: String,
    default: ''
  },
  datePurchased: {
    type: Date,
    default: null
  },
  sizePurchased: {
    type: String,
    default: ''
  },
  pricePaid: {
    type: Number,
    default: 0
  },
  notes: {
    type: String,
    default: ''
  },
  photos: [photoSchema]
}, {
  timestamps: true
});

// Index for efficient user lookups
plantSchema.index({ userId: 1 });
plantSchema.index({ userId: 1, speciesId: 1 });

export default mongoose.model('Plant', plantSchema);
