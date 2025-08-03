// backend/models/certificateModel.js
import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  courseId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Course', 
    required: true 
  },
  userName: { type: String, required: true },
  courseTitle: { type: String, required: true },
  // New fields:
  pdfUrl: { type: String }, // e.g., "/certificates/userId-courseId.pdf"
  verificationCode: { 
    type: String, 
    unique: true,
    default: () => `CERT-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` 
  },
  issuedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Certificate', certificateSchema);