import express from 'express';
import SpeciesImage from '../models/SpeciesImage.js';
import { auth, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Get all images for a species
router.get('/species/:speciesId', async (req, res) => {
  try {
    const images = await SpeciesImage.find({ speciesId: req.params.speciesId })
      .sort({ imageType: 1, createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch images' });
  }
});

// Get all hero images (keyed by speciesId)
router.get('/heroes', async (req, res) => {
  try {
    const images = await SpeciesImage.find({ imageType: 'hero' });
    // Group by speciesId
    const heroMap = images.reduce((acc, img) => {
      if (!acc[img.speciesId]) acc[img.speciesId] = [];
      acc[img.speciesId].push(img);
      return acc;
    }, {});
    res.json(heroMap);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hero images' });
  }
});

// Get all gallery images (keyed by speciesId)
router.get('/gallery', async (req, res) => {
  try {
    const images = await SpeciesImage.find({ imageType: { $in: ['gallery', 'official', 'community'] } });
    // Group by speciesId
    const galleryMap = images.reduce((acc, img) => {
      if (!acc[img.speciesId]) acc[img.speciesId] = [];
      acc[img.speciesId].push(img);
      return acc;
    }, {});
    res.json(galleryMap);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch gallery images' });
  }
});

// Add hero image (admin only)
router.post('/hero', auth, adminOnly, async (req, res) => {
  try {
    const { speciesId, url, caption } = req.body;

    const image = new SpeciesImage({
      speciesId,
      url,
      caption: caption || '',
      imageType: 'hero',
      uploadedBy: req.user._id,
      isOfficial: true
    });

    await image.save();
    res.status(201).json(image);
  } catch (error) {
    console.error('Add hero image error:', error);
    res.status(500).json({ error: 'Failed to add hero image' });
  }
});

// Add gallery image (any authenticated user)
router.post('/gallery', auth, async (req, res) => {
  try {
    const { speciesId, url, caption, contributor, isOfficial } = req.body;

    const image = new SpeciesImage({
      speciesId,
      url,
      caption: caption || '',
      imageType: isOfficial && req.user.isAdmin ? 'official' : 'community',
      contributor: contributor || req.user.displayName,
      uploadedBy: req.user._id,
      isOfficial: isOfficial && req.user.isAdmin
    });

    await image.save();
    res.status(201).json(image);
  } catch (error) {
    console.error('Add gallery image error:', error);
    res.status(500).json({ error: 'Failed to add gallery image' });
  }
});

// Delete image (admin only, or own image)
router.delete('/:id', auth, async (req, res) => {
  try {
    const image = await SpeciesImage.findById(req.params.id);
    
    if (!image) {
      return res.status(404).json({ error: 'Image not found' });
    }

    // Allow deletion if admin or if user uploaded the image
    if (!req.user.isAdmin && image.uploadedBy?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to delete this image' });
    }

    await SpeciesImage.findByIdAndDelete(req.params.id);
    res.json({ message: 'Image deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete image' });
  }
});

export default router;
