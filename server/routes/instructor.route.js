import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import isInstructor from "../middlewares/isInstructor.js";
import {
  createCourse,
  getCreatorCourses,
  editCourse,
  createLecture,
  getCourseLecture,
  editLecture,
  removeLecture,
  getLectureById,
  togglePublishCourse,
} from "../controller/course.controller.js";
import upload from "../utils/multer.js";
import { getInstructorDashboardStats } from "../controller/instructor.controller.js";

const router = express.Router();

// ✅ Instructor-only routes
router.use(isAuthenticated, isInstructor);

// Create new course
// Instructor Course Management Routes
router.post("/course", createCourse);
router.get("/courses", getCreatorCourses);
router.put("/course/:courseId", upload.single("courseThumbnail"), editCourse);

// Instructor Lecture Management Routes
router.post("/course/:courseId/lecture", createLecture);
router.get("/course/:courseId/lectures", getCourseLecture);
router.put("/course/:courseId/lecture/:lectureId", editLecture);
router.delete("/lecture/:lectureId", removeLecture);
router.get("/lecture/:lectureId", getLectureById);

// Publish/unpublish course
router.patch("/course/:courseId/toggle-publish", togglePublishCourse);

router.get("/dashboard", isAuthenticated, isInstructor, getInstructorDashboardStats);



export default router;
