import express from 'express';
import SpeciesEdit from '../models/SpeciesEdit.js';
import CustomSpecies from '../models/CustomSpecies.js';
import { auth, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// ============ SPECIES EDITS ============

// Get all species edits
router.get('/edits', async (req, res) => {
  try {
    const edits = await SpeciesEdit.find();
    // Convert to object keyed by speciesId for easy lookup
    const editsMap = edits.reduce((acc, edit) => {
      acc[edit.speciesId] = edit;
      return acc;
    }, {});
    res.json(editsMap);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch species edits' });
  }
});

// Get edit for specific species
router.get('/edits/:speciesId', async (req, res) => {
  try {
    const edit = await SpeciesEdit.findOne({ speciesId: req.params.speciesId });
    res.json(edit || {});
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch species edit' });
  }
});

// Update species (admin only)
router.patch('/edits/:speciesId', auth, adminOnly, async (req, res) => {
  try {
    const { description, cultivationNotes } = req.body;
    
    const update = {
      speciesId: parseInt(req.params.speciesId),
      editedBy: req.user._id
    };

    if (description !== undefined) update.description = description;
    if (cultivationNotes !== undefined) update.cultivationNotes = cultivationNotes;

    const edit = await SpeciesEdit.findOneAndUpdate(
      { speciesId: req.params.speciesId },
      update,
      { new: true, upsert: true, runValidators: true }
    );

    res.json(edit);
  } catch (error) {
    console.error('Update species error:', error);
    res.status(500).json({ error: 'Failed to update species' });
  }
});

// ============ CUSTOM SPECIES ============

// Get all custom species
router.get('/custom', async (req, res) => {
  try {
    const customSpecies = await CustomSpecies.find().sort({ createdAt: -1 });
    res.json(customSpecies);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch custom species' });
  }
});

// Add custom species (admin only)
router.post('/custom', auth, adminOnly, async (req, res) => {
  try {
    // Generate a unique high ID for custom species
    const lastCustom = await CustomSpecies.findOne().sort({ speciesId: -1 });
    const newId = lastCustom ? lastCustom.speciesId + 1 : 100000;

    const customSpecies = new CustomSpecies({
      ...req.body,
      speciesId: newId,
      createdBy: req.user._id,
      isCustom: true
    });

    await customSpecies.save();
    res.status(201).json(customSpecies);
  } catch (error) {
    console.error('Add custom species error:', error);
    res.status(500).json({ error: 'Failed to add custom species' });
  }
});

// Update custom species (admin only)
router.patch('/custom/:id', auth, adminOnly, async (req, res) => {
  try {
    const customSpecies = await CustomSpecies.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!customSpecies) {
      return res.status(404).json({ error: 'Custom species not found' });
    }

    res.json(customSpecies);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update custom species' });
  }
});

// Delete custom species (admin only)
router.delete('/custom/:id', auth, adminOnly, async (req, res) => {
  try {
    const customSpecies = await CustomSpecies.findByIdAndDelete(req.params.id);

    if (!customSpecies) {
      return res.status(404).json({ error: 'Custom species not found' });
    }

    res.json({ message: 'Custom species deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete custom species' });
  }
});

export default router;
