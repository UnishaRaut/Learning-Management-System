import express from "express";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import upload from "../utils/multer.js";
import {
  createCoursePurchase,
  getCourseDetailWithPurchaseStatus,
  getAllPurchasedCourse,
  verifyCoursePurchase,
} from "../controller/coursePurchase.controller.js";

const router = express.Router();

// 🧑‍🎓 User routes
router.post("/", upload.single("screenshot"), isAuthenticated, createCoursePurchase);
router.get("/course/:courseId/detail-with-status", isAuthenticated, getCourseDetailWithPurchaseStatus);

// ✅ Admin routes
router.get("/admin/all", getAllPurchasedCourse);
router.put("/admin/verify/:purchaseId", verifyCoursePurchase);

export default router;
