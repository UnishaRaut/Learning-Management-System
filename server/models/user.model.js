import mongoose from "mongoose";
import crypto from "crypto";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,  // Recommended to add unique constraint
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["student", "instructor", "admin"],
      default: "student",
    },
    enrolledCourses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],
    photoURL: {
      type: String,
      default: "",
    },

    // === Add password reset token fields ===
    resetPasswordToken: String,
    resetPasswordExpires: Date,
  },
  { timestamps: true }
);

// === Method to generate reset token ===
userSchema.methods.generatePasswordResetToken = function () {
  // Generate random token (unhashed)
  const resetToken = crypto.randomBytes(20).toString("hex");

  // Hash token and set to schema field
  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  // Set expiration (e.g., 1 hour from now)
  this.resetPasswordExpires = Date.now() + 60 * 60 * 1000;

  return resetToken; // Return unhashed token for sending via email
};

export const User = mongoose.model("User", userSchema);
