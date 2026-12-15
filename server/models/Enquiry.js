import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },
    email: {
      type: String,
      trim: true,
      default: '',
      maxlength: 120,
    },
    service: {
      type: String,
      trim: true,
      default: 'Custom Tailoring',
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Completed'],
      default: 'New',
    },
  },
  { timestamps: true }
);

enquirySchema.index({ createdAt: -1 });

export default mongoose.model('Enquiry', enquirySchema);
