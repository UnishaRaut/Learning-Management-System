import express from "express";
import {
  getCourseProgress,
  updateLectureProgress,
  getAllCourseProgress,
  markAsCompleted,
  markAsInCompleted,
} from "../controller/courseProgress.controller.js";
import {isAuthenticated} from "../middlewares/isAuthenticated.js";


const router = express.Router();

// Get progress of one course
router.get("/:courseId", isAuthenticated, getCourseProgress);

// Update a lecture as viewed
router.post("/:courseId/lecture/:lectureId/view", isAuthenticated, updateLectureProgress);

// Get all course progress for a user
router.get("/", isAuthenticated, getAllCourseProgress);

// Mark full course as completed
router.post("/:courseId/complete", isAuthenticated, markAsCompleted);

// Mark full course as not completed
router.post("/:courseId/incomplete", isAuthenticated, markAsInCompleted);

export default router;
