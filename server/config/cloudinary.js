import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '../uploads');

export const isCloudinaryConfigured = () => {
  const name = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  return (
    Boolean(name && key && secret) &&
    !name.startsWith('your_') &&
    !key.startsWith('your_') &&
    !secret.startsWith('your_')
  );
};

export const initCloudinary = () => {
  if (isCloudinaryConfigured()) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    console.log('[Cloudinary] Configured for cloud:', process.env.CLOUDINARY_CLOUD_NAME);
  } else {
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    console.warn('[Cloudinary] Credentials not configured; using local /uploads fallback.');
  }
};

export const uploadBuffer = (file) => {
  if (isCloudinaryConfigured()) {
    const folder = process.env.CLOUDINARY_FOLDER || 'gulshan-tailor/gallery';
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        },
        (error, result) => {
          if (error) return reject(error);
          resolve({
            imageUrl: result.secure_url,
            publicId: result.public_id,
            storage: 'cloudinary',
          });
        }
      );
      stream.end(file.buffer);
    });
  }

  // Local fallback if Cloudinary credentials are not yet provided
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  const ext = path.extname(file.originalname) || '.jpg';
  const safeBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'tailor';
  const filename = `${Date.now()}-${Math.round(Math.random() * 1e6)}-${safeBase}${ext}`;
  const filePath = path.join(uploadsDir, filename);
  fs.writeFileSync(filePath, file.buffer);

  return Promise.resolve({
    imageUrl: `/uploads/${filename}`,
    publicId: `local:${filename}`,
    storage: 'local',
  });
};

export const deleteImage = async (publicId) => {
  if (!publicId) return;
  if (publicId.startsWith('local:')) {
    const filename = publicId.replace(/^local:/, '');
    const filePath = path.join(uploadsDir, filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    return;
  }

  if (isCloudinaryConfigured()) {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (err) {
      console.warn('[Cloudinary] Delete failed:', err.message);
    }
  }
};
