// routes/adminRoutes.js
import express from "express";
import bcrypt from "bcryptjs";

import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import isAdmin from "../middlewares/isAdmin.js";

import { User } from "../models/user.model.js";

import {
  adminLogin,
  adminLogout,
  generateCertificate,
  getAdminDashboardStats,
  verifyPurchase,
} from "../controller/adminController.js";

import {
  getAllUsers,
  updateUserRole,
  deleteUser,
} from "../controller/adminUser.controller.js";

import {
  getAllPurchasedCourse,
  verifyCoursePurchase,
} from "../controller/coursePurchase.controller.js";

import {
  getAllCourses,
  toggleCoursePublish,
  deleteCourse,
} from "../controller/adminCourse.controller.js";

const router = express.Router();

// Public routes
router.post("/login", adminLogin);
router.post("/logout", adminLogout);

// Protect all routes below with authentication and admin role check
router.use(isAuthenticated, isAdmin);

// User management
router.get("/users", getAllUsers);
router.put("/users/:id", updateUserRole);
router.delete("/users/:id", deleteUser);

// Course purchase management
router.get("/purchases", getAllPurchasedCourse);
router.patch("/purchases/:id/verify", verifyPurchase);

// Admin dashboard
router.get("/dashboard", getAdminDashboardStats);


//course management
router.get("/courses", isAuthenticated, isAdmin, getAllCourses);
router.patch("/courses/:id/toggle-publish", isAuthenticated, isAdmin, toggleCoursePublish);
router.delete("/courses/:id", isAuthenticated, isAdmin, deleteCourse);
router.post("/courses/:courseId/certificates/:userId", generateCertificate);
// Instructors management
router.post("/instructors", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newInstructor = new User({
      name,
      email,
      password: hashedPassword,
      role: "instructor",
    });

    await newInstructor.save();

    res.status(201).json({
      success: true,
      message: "Instructor created successfully",
      instructor: {
        id: newInstructor._id,
        name: newInstructor.name,
        email: newInstructor.email,
      },
    });
  } catch (error) {
    console.error("Error creating instructor:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

router.get("/instructors", async (req, res) => {
  try {
    const instructors = await User.find({ role: "instructor" }).select("-password");
    res.status(200).json(instructors);
  } catch (error) {
    console.error("Error fetching instructors:", error);
    res.status(500).json({ message: "Server error" });
  }
});




export default router;
