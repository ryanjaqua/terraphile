import mongoose from 'mongoose';

const cultivationNotesSchema = new mongoose.Schema({
  difficulty: String,
  light: String,
  water: String,
  temperature: String,
  soil: String,
  fertilizer: String,
  notes: String
}, { _id: false });

const speciesEditSchema = new mongoose.Schema({
  speciesId: {
    type: Number,
    required: true,
    unique: true
  },
  // Editable fields
  description: {
    type: String,
    default: null
  },
  cultivationNotes: {
    type: cultivationNotesSchema,
    default: null
  },
  // Track who made the edit
  editedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

export default mongoose.model('SpeciesEdit', speciesEditSchema);
