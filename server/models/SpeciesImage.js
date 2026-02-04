import mongoose from 'mongoose';

const speciesImageSchema = new mongoose.Schema({
  speciesId: {
    type: Number,
    required: true
  },
  url: {
    type: String,
    required: true
  },
  caption: {
    type: String,
    default: ''
  },
  imageType: {
    type: String,
    enum: ['hero', 'gallery', 'official', 'community'],
    default: 'gallery'
  },
  contributor: {
    type: String,
    default: 'Anonymous'
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isOfficial: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for efficient species lookups
speciesImageSchema.index({ speciesId: 1 });
speciesImageSchema.index({ speciesId: 1, imageType: 1 });

export default mongoose.model('SpeciesImage', speciesImageSchema);
