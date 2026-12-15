import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '../data');
const galleryFile = path.join(dataDir, 'gallery.json');
const enquiriesFile = path.join(dataDir, 'enquiries.json');
const adminsFile = path.join(dataDir, 'admins.json');

const ensureDir = () => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
};

const readJson = (filePath, fallback) => {
  ensureDir();
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2));
    return fallback;
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return fallback;
  }
};

const writeJson = (filePath, data) => {
  ensureDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

const genId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export const DEFAULT_GALLERY_SEED = [
  {
    _id: 'seed-1',
    title: 'Emerald Cotton Kurta & Paijama Suit',
    description:
      'Custom-tailored emerald green cotton kurta with mandarin collar, neat placket stitching, and crisp white tailored paijama.',
    category: 'Kurta & Paijama Suit',
    imageUrl: '/images/cat-kurta-paijama.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
  {
    _id: 'seed-2',
    title: 'Ivory Classic Kurta & Salwar Suit',
    description:
      'Hand-cut ivory cotton kurta paired with traditional wide-pleated white salwar—breathable and balanced for everyday and Eid wear.',
    category: 'Kurta & Salwar Suit',
    imageUrl: '/images/cat-kurta-salwar.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  },
  {
    _id: 'seed-3',
    title: 'Fine Placket & Collar Kurta Embroidery',
    description:
      'Intricate tone-on-tone resham embroidery along the mandarin collar and buttoned placket finished with clean topstitching.',
    category: 'Kurta Embroidery',
    imageUrl: '/images/cat-kurta-embroidery.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  {
    _id: 'seed-4',
    title: 'Olive Linen Kurta & Tailored Pant',
    description:
      'Contemporary olive-green linen kurta paired with crisp straight-leg formal trousers for smart casual and festive occasions.',
    category: 'Kurta & Pant',
    imageUrl: '/images/cat-kurta-pant.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
  },
  {
    _id: 'seed-5',
    title: 'Charcoal Black Pathani Suit',
    description:
      'Classic charcoal-black Pathani Suit tailored with crisp collar structure, clean cuffs, and comfortable matching white bottoms.',
    category: 'Pathani Suit',
    imageUrl: '/images/cat-pathani.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
  },
  {
    _id: 'seed-6',
    title: 'Traditional White Cotton Aligadh Suit',
    description:
      'Classic white cotton Aligarhi kurta paired with tailored straight-cut Aligadh paijama—crafted for timeless elegance and comfort.',
    category: 'Aligadh Suit',
    imageUrl: '/images/cat-aligadh.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    _id: 'seed-7',
    title: 'Cream Silk-Cotton Chudidar Suit',
    description:
      'Festive cream kurta tailored with traditional gathered Chudidar trousers at the ankle for weddings and special celebrations.',
    category: 'Chudidar Suit',
    imageUrl: '/images/cat-chudidar.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
  },
  {
    _id: 'seed-8',
    title: 'Lungies, Rumal & Topi — Woven Cotton Collection',
    description:
      'Fine woven checkered fabrics, soft white cotton Rumals, traditional Lungies, and stitched Topis stocked in-store.',
    category: 'Lungies - Rumal - Topi',
    imageUrl: '/images/cat-lungies-rumal-topi.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
  },
  {
    _id: 'seed-9',
    title: 'Traditional Attar & Kurta Show Buttons',
    description:
      'Pure traditional Attar perfume vials and decorative kurta Show Buttons available at Gulshan Tailor to complete every festive look.',
    category: 'Show Button & Attar',
    imageUrl: '/images/cat-showbutton-attar.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    _id: 'seed-10',
    title: 'Suiting & Shirting Material Collection',
    description:
      'Handpicked emerald, charcoal, navy, and crisp white suiting & shirting fabric bolts ready to be measured and custom-stitched.',
    category: 'Suiting, Shirting Material',
    imageUrl: '/images/cat-suiting-shirting.jpg',
    publicId: '',
    featured: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
  },
];

export const localStore = {
  getAdmins() {
    const admins = readJson(adminsFile, []);
    if (admins.length === 0) {
      const email = (process.env.ADMIN_EMAIL || 'admin@gulshantailor.in').toLowerCase();
      const password = process.env.ADMIN_PASSWORD || 'Gulshan@2026';
      const name = process.env.ADMIN_NAME || 'Juned U. Lal';
      const seeded = [
        {
          _id: 'admin-1',
          name,
          email,
          passwordHash: bcrypt.hashSync(password, 10),
          role: 'admin',
          createdAt: new Date().toISOString(),
        },
      ];
      writeJson(adminsFile, seeded);
      return seeded;
    }
    return admins;
  },

  findAdminByEmail(email) {
    return this.getAdmins().find((a) => a.email === email.toLowerCase());
  },

  findAdminById(id) {
    return this.getAdmins().find((a) => a._id === id);
  },

  updateAdminPassword(id, newHash) {
    const admins = this.getAdmins();
    const idx = admins.findIndex((a) => a._id === id);
    if (idx === -1) return null;
    admins[idx].passwordHash = newHash;
    writeJson(adminsFile, admins);
    return admins[idx];
  },

  getGallery({ category, search } = {}) {
    let items = readJson(galleryFile, null);
    if (items === null) {
      items = DEFAULT_GALLERY_SEED;
      writeJson(galleryFile, items);
    }
    if (category && category !== 'All') {
      items = items.filter((item) => item.category === category);
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          (item.description || '').toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }
    return items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  createGalleryItems(newItems) {
    const items = this.getGallery();
    const now = Date.now();
    const created = newItems.map((item, idx) => ({
      _id: genId(),
      title: item.title,
      description: item.description || '',
      category: item.category || 'Kurta & Paijama Suit',
      imageUrl: item.imageUrl,
      publicId: item.publicId || '',
      featured: Boolean(item.featured),
      createdAt: new Date(now + idx).toISOString(),
      updatedAt: new Date(now + idx).toISOString(),
    }));
    const updated = [...created, ...items];
    writeJson(galleryFile, updated);
    return created;
  },

  getGalleryById(id) {
    return this.getGallery().find((item) => item._id === id) || null;
  },

  updateGalleryItem(id, patch) {
    const items = this.getGallery();
    const idx = items.findIndex((item) => item._id === id);
    if (idx === -1) return null;
    items[idx] = {
      ...items[idx],
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    writeJson(galleryFile, items);
    return items[idx];
  },

  deleteGalleryItem(id) {
    const items = this.getGallery();
    const target = items.find((item) => item._id === id);
    if (!target) return null;
    const remaining = items.filter((item) => item._id !== id);
    writeJson(galleryFile, remaining);
    return target;
  },

  getEnquiries() {
    const list = readJson(enquiriesFile, []);
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  createEnquiry(payload) {
    const list = this.getEnquiries();
    const doc = {
      _id: genId(),
      name: payload.name,
      phone: payload.phone,
      email: payload.email || '',
      service: payload.service || 'Custom Tailoring',
      message: payload.message,
      status: 'New',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    writeJson(enquiriesFile, [doc, ...list]);
    return doc;
  },

  updateEnquiryStatus(id, status) {
    const list = this.getEnquiries();
    const idx = list.findIndex((e) => e._id === id);
    if (idx === -1) return null;
    list[idx].status = status;
    list[idx].updatedAt = new Date().toISOString();
    writeJson(enquiriesFile, list);
    return list[idx];
  },

  deleteEnquiry(id) {
    const list = this.getEnquiries();
    const target = list.find((e) => e._id === id);
    if (!target) return null;
    writeJson(
      enquiriesFile,
      list.filter((e) => e._id !== id)
    );
    return target;
  },
};
