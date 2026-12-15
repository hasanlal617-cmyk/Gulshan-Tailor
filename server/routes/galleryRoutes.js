import express from 'express';
import GalleryItem, { GALLERY_CATEGORIES } from '../models/GalleryItem.js';
import { isDbConnected } from '../config/db.js';
import { uploadBuffer, deleteImage } from '../config/cloudinary.js';
import { localStore } from '../utils/localStore.js';
import { requireAdmin } from '../middleware/auth.js';
import { uploadMiddleware } from '../middleware/upload.js';

const router = express.Router();

// Public: List gallery items (latest first, optional category & search filter)
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;

    if (isDbConnected()) {
      const filter = {};
      if (category && category !== 'All') {
        filter.category = category;
      }
      if (search && search.trim()) {
        const regex = new RegExp(search.trim(), 'i');
        filter.$or = [{ title: regex }, { description: regex }, { category: regex }];
      }
      const items = await GalleryItem.find(filter).sort({ createdAt: -1 }).lean();
      return res.json({ items, categories: GALLERY_CATEGORIES });
    }

    const items = localStore.getGallery({ category, search });
    return res.json({ items, categories: GALLERY_CATEGORIES });
  } catch (err) {
    console.error('[Gallery GET]', err);
    return res.status(500).json({ message: 'Failed to load gallery items.' });
  }
});

// Admin: Upload single or multiple images
router.post(
  '/',
  requireAdmin,
  uploadMiddleware.array('images', 20),
  async (req, res) => {
    try {
      const files = req.files || [];
      if (files.length === 0) {
        return res.status(400).json({ message: 'Please select at least one image to upload.' });
      }

      const category = GALLERY_CATEGORIES.includes(req.body.category)
        ? req.body.category
        : 'Kurta & Paijama Suit';
      const baseTitle = (req.body.title || '').trim();
      const description = (req.body.description || '').trim();
      const featured = req.body.featured === 'true' || req.body.featured === true;

      // Optional per-file titles JSON array when uploading multiple files
      let perFileTitles = [];
      if (req.body.titles) {
        try {
          perFileTitles = JSON.parse(req.body.titles);
        } catch {
          perFileTitles = [];
        }
      }

      const uploadedResults = await Promise.all(files.map((file) => uploadBuffer(file)));

      const payloads = uploadedResults.map((uploaded, index) => {
        const fallbackName = files[index].originalname
          .replace(/\.[^/.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .trim();
        const computedTitle =
          (Array.isArray(perFileTitles) && perFileTitles[index]?.trim()) ||
          (files.length > 1 && baseTitle ? `${baseTitle} #${index + 1}` : baseTitle) ||
          fallbackName ||
          `${category} Showcase`;

        return {
          title: computedTitle,
          description,
          category,
          imageUrl: uploaded.imageUrl,
          publicId: uploaded.publicId,
          featured,
        };
      });

      if (isDbConnected()) {
        const created = await GalleryItem.insertMany(payloads);
        return res.status(201).json({
          message: `Uploaded ${created.length} image(s) successfully.`,
          items: created,
        });
      }

      const created = localStore.createGalleryItems(payloads);
      return res.status(201).json({
        message: `Uploaded ${created.length} image(s) successfully.`,
        items: created,
      });
    } catch (err) {
      console.error('[Gallery POST]', err);
      return res.status(500).json({ message: err.message || 'Image upload failed.' });
    }
  }
);

// Admin: Edit gallery item (metadata + optional image replacement)
router.put(
  '/:id',
  requireAdmin,
  uploadMiddleware.single('image'),
  async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description, category, featured } = req.body;

      let existing;
      if (isDbConnected()) {
        existing = await GalleryItem.findById(id);
      } else {
        existing = localStore.getGalleryById(id);
      }

      if (!existing) {
        return res.status(404).json({ message: 'Gallery item not found.' });
      }

      const patch = {};
      if (typeof title === 'string' && title.trim()) patch.title = title.trim();
      if (typeof description === 'string') patch.description = description.trim();
      if (category && GALLERY_CATEGORIES.includes(category)) patch.category = category;
      if (featured !== undefined) {
        patch.featured = featured === 'true' || featured === true;
      }

      if (req.file) {
        const uploaded = await uploadBuffer(req.file);
        if (existing.publicId) {
          await deleteImage(existing.publicId);
        }
        patch.imageUrl = uploaded.imageUrl;
        patch.publicId = uploaded.publicId;
      }

      if (isDbConnected()) {
        const updated = await GalleryItem.findByIdAndUpdate(id, patch, {
          new: true,
          runValidators: true,
        });
        return res.json({ message: 'Gallery item updated.', item: updated });
      }

      const updated = localStore.updateGalleryItem(id, patch);
      return res.json({ message: 'Gallery item updated.', item: updated });
    } catch (err) {
      console.error('[Gallery PUT]', err);
      return res.status(500).json({ message: 'Failed to update gallery item.' });
    }
  }
);

// Admin: Delete gallery item (removes from Cloudinary + DB)
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    let deleted;

    if (isDbConnected()) {
      deleted = await GalleryItem.findByIdAndDelete(id);
    } else {
      deleted = localStore.deleteGalleryItem(id);
    }

    if (!deleted) {
      return res.status(404).json({ message: 'Gallery item not found.' });
    }

    if (deleted.publicId) {
      await deleteImage(deleted.publicId);
    }

    return res.json({ message: 'Gallery item deleted.', id });
  } catch (err) {
    console.error('[Gallery DELETE]', err);
    return res.status(500).json({ message: 'Failed to delete gallery item.' });
  }
});

export default router;
