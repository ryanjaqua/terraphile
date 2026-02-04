import mongoose from 'mongoose';

const rangeSchema = new mongoose.Schema({
  minLat: Number,
  maxLat: Number,
  minLng: Number,
  maxLng: Number
}, { _id: false });

const occurrenceSchema = new mongoose.Schema({
  location: String,
  country: String,
  lat: Number,
  lng: Number,
  year: Number,
  collector: String,
  institution: String
}, { _id: false });

const cultivationNotesSchema = new mongoose.Schema({
  difficulty: String,
  light: String,
  water: String,
  temperature: String,
  soil: String,
  fertilizer: String,
  notes: String
}, { _id: false });

const customSpeciesSchema = new mongoose.Schema({
  // Use a high ID range to avoid conflicts with built-in species
  speciesId: {
    type: Number,
    required: true,
    unique: true
  },
  scientific: {
    type: String,
    required: true
  },
  common: [{
    type: String
  }],
  genus: {
    type: String,
    required: true
  },
  family: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['LC', 'NT', 'VU', 'EN', 'CR', 'EW'],
    default: 'LC'
  },
  cites: {
    type: String,
    enum: ['I', 'II'],
    default: 'II'
  },
  native: String,
  countries: [String],
  height: String,
  trend: {
    type: String,
    enum: ['Stable', 'Decreasing', 'Increasing', 'Unknown'],
    default: 'Unknown'
  },
  threats: [String],
  protected: [String],
  description: String,
  cultivationNotes: cultivationNotesSchema,
  range: rangeSchema,
  occurrences: [occurrenceSchema],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isCustom: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('CustomSpecies', customSpeciesSchema);
