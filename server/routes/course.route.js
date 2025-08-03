import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import {
  searchCourse,
  getPublishedCourse,
  addCourseReview,
  getCourseReviews,
  getCourseById,
  deleteReview,
  updateReview,
} from "../controller/course.controller.js";

const router = express.Router();

// 🔓 Public routes (no auth required)
router.get("/search", searchCourse); // ✅ Removed isAuthenticated
router.get("/published-courses", getPublishedCourse); // ✅ Removed isAuthenticated
router.get("/:courseId", getCourseById); // ✅ Removed isAuthenticated (if course details should be public)

// 🔒 Protected routes (require auth)
router.get("/:courseId/reviews", isAuthenticated, getCourseReviews); // ✅ Only logged-in users can see reviews (optional)
router.post("/:courseId/reviews", isAuthenticated, addCourseReview); // ✅ Only logged-in users can review
router.put("/:courseId/reviews/:reviewId", isAuthenticated, updateReview); // ✅ Only logged-in users can update reviews
router.delete("/:courseId/reviews/:reviewId", isAuthenticated, deleteReview); // ✅ Only logged-in users can delete reviews

export default router;