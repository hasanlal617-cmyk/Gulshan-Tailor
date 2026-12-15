import express from 'express';
import Enquiry from '../models/Enquiry.js';
import { isDbConnected } from '../config/db.js';
import { localStore } from '../utils/localStore.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public: Submit customer enquiry
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, service, message } = req.body;
    if (!name?.trim() || !phone?.trim() || !message?.trim()) {
      return res.status(400).json({
        message: 'Name, phone number, and your tailoring requirement are required.',
      });
    }

    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      email: (email || '').trim(),
      service: (service || 'Custom Tailoring').trim(),
      message: message.trim(),
    };

    const created = isDbConnected()
      ? await Enquiry.create(payload)
      : localStore.createEnquiry(payload);

    return res.status(201).json({
      message: 'Thank you! Your tailoring enquiry has been received.',
      enquiry: created,
    });
  } catch (err) {
    console.error('[Enquiry POST]', err);
    return res.status(500).json({ message: 'Could not submit enquiry.' });
  }
});

// Admin: List enquiries
router.get('/', requireAdmin, async (_req, res) => {
  try {
    const enquiries = isDbConnected()
      ? await Enquiry.find().sort({ createdAt: -1 }).lean()
      : localStore.getEnquiries();
    return res.json({ enquiries });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to load enquiries.' });
  }
});

// Admin: Update enquiry status
router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['New', 'Contacted', 'Completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const updated = isDbConnected()
      ? await Enquiry.findByIdAndUpdate(req.params.id, { status }, { new: true })
      : localStore.updateEnquiryStatus(req.params.id, status);

    if (!updated) {
      return res.status(404).json({ message: 'Enquiry not found.' });
    }
    return res.json({ message: 'Status updated.', enquiry: updated });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update enquiry.' });
  }
});

// Admin: Delete enquiry
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = isDbConnected()
      ? await Enquiry.findByIdAndDelete(req.params.id)
      : localStore.deleteEnquiry(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: 'Enquiry not found.' });
    }
    return res.json({ message: 'Enquiry deleted.' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete enquiry.' });
  }
});

export default router;
