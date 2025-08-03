import express from "express";
import {
  getUserProfile,
  logout,
  register,
  login,
  updateProfile,
  forgotPassword,
  resetPassword,
} from "../controller/userController.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";
import upload from "../utils/multer.js";

const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/profile").get(isAuthenticated, getUserProfile);
router.route("/profile/update").put(isAuthenticated, upload.single("profilePhoto"), updateProfile);

// NEW routes for password reset
router.route("/forgot-password").post(forgotPassword);
router.route("/reset-password/:token")
  .post(resetPassword)
  .put(resetPassword); // Add this line

export default router;
