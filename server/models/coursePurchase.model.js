import mongoose from "mongoose";

const coursePurchaseSchema = new mongoose.Schema({
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  courseTitle: {
    type: String,
    required: true
  },
  coursePrice: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed','verified'],
    default: 'pending'
  },
  paymentId: {
    type: String,
    required: true
  },
  screenshotUrl: {
    type: String,
    required: false
  },
  isVerified: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

export const CoursePurchase = mongoose.model('CoursePurchase', coursePurchaseSchema);
