import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

import { connectDB, isDbConnected } from '../config/db.js';
import Admin from '../models/Admin.js';
import GalleryItem from '../models/GalleryItem.js';
import { DEFAULT_GALLERY_SEED } from './localStore.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export const ensureSeeded = async () => {
  if (!isDbConnected()) return;

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@gulshantailor.in').toLowerCase();
  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const password = process.env.ADMIN_PASSWORD || 'Gulshan@2026';
    await Admin.create({
      name: process.env.ADMIN_NAME || 'Juned U. Lal',
      email: adminEmail,
      passwordHash: await bcrypt.hash(password, 10),
      role: 'admin',
    });
    console.log(`[Seed] Created default admin: ${adminEmail}`);
  }

  const galleryCount = await GalleryItem.countDocuments();
  if (galleryCount === 0) {
    const cleanSeed = DEFAULT_GALLERY_SEED.map(({ _id, ...rest }) => rest);
    await GalleryItem.insertMany(cleanSeed);
    console.log(`[Seed] Seeded ${cleanSeed.length} default gallery showcase items.`);
  }
};

// Allow running directly via `npm run seed`
const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isDirectRun) {
  connectDB()
    .then(async (ok) => {
      if (!ok) {
        console.error('[Seed] Cannot seed MongoDB: MONGO_URI not connected.');
        process.exit(1);
      }
      await ensureSeeded();
      console.log('[Seed] Done.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('[Seed] Error:', err);
      process.exit(1);
    });
}
