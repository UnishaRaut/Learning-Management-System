// middlewares/isInstructor.js
import { User } from '../models/user.model.js';

export default async function isInstructor(req, res, next) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    // If you want fresh DB fetch to verify role
    const user = await User.findById(req.user._id);
    if (!user) return res.status(401).json({ message: "User not found" });

    if (user.role !== "instructor") {
      return res.status(403).json({ message: "Access denied. Instructors only." });
    }

    next();
  } catch (error) {
    console.error("Instructor check failed:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
