import mongoose from 'mongoose';

export const GALLERY_CATEGORIES = [
  'Kurta & Paijama Suit',
  'Kurta & Salwar Suit',
  'Kurta Embroidery',
  'Kurta & Pant',
  'Pathani Suit',
  'Aligadh Suit',
  'Chudidar Suit',
  'Lungies - Rumal - Topi',
  'Show Button & Attar',
  'Suiting, Shirting Material',
];

const galleryItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: 500,
    },
    category: {
      type: String,
      required: true,
      enum: GALLERY_CATEGORIES,
      default: 'Kurta & Paijama Suit',
    },
    imageUrl: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

galleryItemSchema.index({ category: 1, createdAt: -1 });

export default mongoose.model('GalleryItem', galleryItemSchema);
