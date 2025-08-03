// middlewares/isAdminOrInstructor.js
import { User } from '../models/user.model.js';

export default async function isAdminOrInstructor(req, res, next) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    // Admin shortcut (no DB lookup needed)
    if (req.user.role === "admin") {
      return next();
    }

    const user = await User.findById(req.user._id);
    if (!user) return res.status(401).json({ message: "User not found" });

    if (user.role !== "admin" && user.role !== "instructor") {
      return res.status(403).json({ message: "Access denied. Only admins or instructors allowed." });
    }

    next();
  } catch (error) {
    console.error("Role check failed:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
