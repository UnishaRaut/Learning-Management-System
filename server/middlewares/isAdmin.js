import { User } from "../models/user.model.js";

export default async function isAdmin(req, res, next) {
  try {
    if (req.user?.role === "admin") return next();

    if (!req.id) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const user = await User.findById(req.id);
    if (!user) return res.status(401).json({ message: "User not found" });

    if (user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    next();
  } catch (error) {
    console.error("Admin check failed:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
