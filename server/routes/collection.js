import express from 'express';
import Plant from '../models/Plant.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Get user's collection
router.get('/', auth, async (req, res) => {
  try {
    const plants = await Plant.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(plants);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch collection' });
  }
});

// Add plant to collection
router.post('/', auth, async (req, res) => {
  try {
    const { speciesId, speciesName, nickname, datePurchased, sizePurchased, pricePaid, notes } = req.body;

    const plant = new Plant({
      userId: req.user._id,
      speciesId,
      speciesName,
      nickname: nickname || '',
      datePurchased: datePurchased || null,
      sizePurchased: sizePurchased || '',
      pricePaid: pricePaid || 0,
      notes: notes || '',
      photos: []
    });

    await plant.save();
    res.status(201).json(plant);
  } catch (error) {
    console.error('Add plant error:', error);
    res.status(500).json({ error: 'Failed to add plant' });
  }
});

// Update plant
router.patch('/:id', auth, async (req, res) => {
  const allowedUpdates = ['nickname', 'datePurchased', 'sizePurchased', 'pricePaid', 'notes'];
  const updates = Object.keys(req.body)
    .filter(key => allowedUpdates.includes(key))
    .reduce((obj, key) => {
      obj[key] = req.body[key];
      return obj;
    }, {});

  try {
    const plant = await Plant.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updates,
      { new: true, runValidators: true }
    );

    if (!plant) {
      return res.status(404).json({ error: 'Plant not found' });
    }

    res.json(plant);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update plant' });
  }
});

// Delete plant
router.delete('/:id', auth, async (req, res) => {
  try {
    const plant = await Plant.findOneAndDelete({ _id: req.params.id, userId: req.user._id });

    if (!plant) {
      return res.status(404).json({ error: 'Plant not found' });
    }

    res.json({ message: 'Plant removed from collection' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete plant' });
  }
});

// Add photo to plant
router.post('/:id/photos', auth, async (req, res) => {
  try {
    const { url, caption } = req.body;

    const plant = await Plant.findOne({ _id: req.params.id, userId: req.user._id });
    if (!plant) {
      return res.status(404).json({ error: 'Plant not found' });
    }

    plant.photos.push({
      url,
      caption: caption || '',
      date: new Date()
    });

    await plant.save();
    res.json(plant);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add photo' });
  }
});

// Delete photo from plant
router.delete('/:id/photos/:photoId', auth, async (req, res) => {
  try {
    const plant = await Plant.findOne({ _id: req.params.id, userId: req.user._id });
    if (!plant) {
      return res.status(404).json({ error: 'Plant not found' });
    }

    plant.photos = plant.photos.filter(p => p._id.toString() !== req.params.photoId);
    await plant.save();

    res.json(plant);
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete photo' });
  }
});

// Get collection stats
router.get('/stats', auth, async (req, res) => {
  try {
    const plants = await Plant.find({ userId: req.user._id });
    
    const stats = {
      totalPlants: plants.length,
      uniqueSpecies: new Set(plants.map(p => p.speciesId)).size,
      totalValue: plants.reduce((sum, p) => sum + (p.pricePaid || 0), 0),
      totalPhotos: plants.reduce((sum, p) => sum + (p.photos?.length || 0), 0)
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

export default router;
