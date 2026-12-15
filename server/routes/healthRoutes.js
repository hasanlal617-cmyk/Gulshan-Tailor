import express from 'express';
import { isDbConnected } from '../config/db.js';
import { isCloudinaryConfigured } from '../config/cloudinary.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'Gulshan Tailor API',
    database: isDbConnected() ? 'mongodb' : 'local-fallback',
    storage: isCloudinaryConfigured() ? 'cloudinary' : 'local-uploads',
    timestamp: new Date().toISOString(),
  });
});

export default router;
