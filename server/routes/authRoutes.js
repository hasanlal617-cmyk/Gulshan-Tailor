import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';
import { isDbConnected } from '../config/db.js';
import { localStore } from '../utils/localStore.js';
import { getJwtSecret, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    let admin;
    let isMatch = false;

    if (isDbConnected()) {
      admin = await Admin.findOne({ email: email.toLowerCase().trim() });
      if (admin) {
        isMatch = await admin.comparePassword(password);
      }
    } else {
      admin = localStore.findAdminByEmail(email.trim());
      if (admin) {
        isMatch = await bcrypt.compare(password, admin.passwordHash);
      }
    }

    if (!admin || !isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: admin._id.toString(), email: admin.email, name: admin.name, role: admin.role },
      getJwtSecret(),
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return res.json({
      token,
      admin: {
        id: admin._id.toString(),
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    console.error('[Auth Login]', err);
    return res.status(500).json({ message: 'Login failed. Please try again.' });
  }
});

router.get('/me', requireAdmin, async (req, res) => {
  try {
    let admin = null;
    if (isDbConnected()) {
      admin = await Admin.findById(req.admin.id).select('-passwordHash');
    } else {
      const found = localStore.findAdminById(req.admin.id);
      if (found) {
        admin = {
          id: found._id,
          name: found.name,
          email: found.email,
          role: found.role,
        };
      }
    }

    if (!admin) {
      return res.status(404).json({ message: 'Admin user not found.' });
    }

    return res.json({ admin });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to load profile.' });
  }
});

router.post('/change-password', requireAdmin, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: 'Provide current password and a new password (min 6 characters).' });
    }

    if (isDbConnected()) {
      const admin = await Admin.findById(req.admin.id);
      if (!admin || !(await admin.comparePassword(currentPassword))) {
        return res.status(400).json({ message: 'Current password is incorrect.' });
      }
      admin.passwordHash = await bcrypt.hash(newPassword, 10);
      await admin.save();
    } else {
      const admin = localStore.findAdminById(req.admin.id);
      if (!admin || !(await bcrypt.compare(currentPassword, admin.passwordHash))) {
        return res.status(400).json({ message: 'Current password is incorrect.' });
      }
      localStore.updateAdminPassword(req.admin.id, await bcrypt.hash(newPassword, 10));
    }

    return res.json({ message: 'Password updated successfully.' });
  } catch (err) {
    return res.status(500).json({ message: 'Could not update password.' });
  }
});

export default router;
