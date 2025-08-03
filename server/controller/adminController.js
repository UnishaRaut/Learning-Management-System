import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { CoursePurchase } from "../models/coursePurchase.model.js";
import { Course } from "../models/course.model.js";
import { Notification } from "../models/notificationModel.js";

export const adminLogin = async (req, res) => {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (email !== adminEmail || password !== adminPassword) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const adminUser = {
    _id: "64a7f4bfa1f2b5c123456789", // example ObjectId string
    name: "Admin",
    email: adminEmail,
    role: "admin",
  };

  const token = jwt.sign(
  {
    userId: "admin", // or any unique identifier
    role: "admin",
  },
  process.env.SECRET_KEY,
  { expiresIn: "1d" }
);


  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // true only in production with HTTPS
    sameSite: "lax", // 'lax' is better for local testing than 'strict'
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    // path: "/"  <-- omitted, defaults to root path, so cookie sent on all routes
  });

  return res.status(200).json({
    message: "Admin logged in successfully",
    user: adminUser,
  });
};

export const adminLogout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    // path: "/"  <-- omit or set to root to match login cookie
  });

  res.status(200).json({ message: "Admin logged out successfully" });
};



// At bottom of controller/adminController.js
export const getAdminDashboardStats = async (req, res) => {
  try {
    const totalInstructors = await User.countDocuments({ role: "instructor" });
    const totalStudents = await User.countDocuments({ role: "student" });

    const purchases = await CoursePurchase.find({
      status: "completed",
      isVerified: true,
    });

    const totalPurchases = purchases.length;
    const totalRevenue = purchases.reduce(
      (sum, p) => sum + (Number(p.coursePrice) || 0),
      0
    );

    res.status(200).json({
      success: true,
      totalInstructors,
      totalStudents,
      totalPurchases,
      totalRevenue,
    });
  } catch (error) {
    console.error("Admin Dashboard Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const approveCourse = async (req, res) => {
  console.log("approveCourse triggered", req.params.id);

  try {
    const courseId = req.params.id;

    const course = await Course.findById(courseId).populate("instructor");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    course.status = "approved";
    await course.save();

    // Send notification to instructor
    await Notification.create({
      userId: course.instructor._id,
      message: `Your course "${course.title}" has been approved by admin.`,
      type: "admin",
    });

    return res.status(200).json({ message: "Course approved and notification sent." });
  } catch (error) {
    console.error("Approve Course Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const verifyPurchase = async (req, res) => {
  try {
    const purchaseId = req.params.id;

    // Populate user and course so we can notify the student
    const purchase = await CoursePurchase.findById(purchaseId).populate("user course");

    if (!purchase) {
      return res.status(404).json({ message: "Purchase not found" });
    }

    purchase.isVerified = true;
    purchase.status = "completed";
    await purchase.save();

    // Notify the student
    await Notification.create({
      userId: purchase.user._id,
      message: ` Your purchase for "${purchase.course.title}" has been verified. You can now access the course.`,
      type: "purchase",
    });

    return res.status(200).json({ message: "Purchase verified and student notified." });
  } catch (error) {
    console.error(" Error verifying purchase:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// server/controllers/adminController.js

export const generateCertificate = async (req, res) => {
  try {
    const { courseId, userId } = req.params;

    // Check if user completed the course (you might need additional checks)
    const purchase = await CoursePurchase.findOne({
      userId,
      courseId,
      status: "completed",
      isVerified: true
    });

    if (!purchase) {
      return res.status(400).json({ message: "User hasn't completed this course" });
    }

    // Your certificate generation logic here
    // const certificate = await generateCertificateForUser(userId, courseId);

    // Send notification to user
    const course = await Course.findById(courseId);
    await Notification.create({
      userId,
      message: ` Your certificate for "${course.title}" is now available!`,
      type: "certificate"
    });

    return res.status(200).json({ 
      success: true,
      message: "Certificate generated and user notified"
    });

  } catch (error) {
    console.error("Certificate generation error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};