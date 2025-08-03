import express from "express";
import { getNotifications, markAsRead } from "../controller/notificationController.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js"; // your auth middleware

const router = express.Router();

router.get("/", isAuthenticated, getNotifications);
router.patch("/:id/read", isAuthenticated, markAsRead);

export default router;
