import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ success: false, message: "User not authenticated" });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.SECRET_KEY);
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(401).json({ success: false, message: "Token expired" });
      }
      console.error(" JWT verification failed:", error.message);
      return res.status(401).json({ success: false, message: "Authentication failed" });
    }

    // If admin, skip DB lookup
    if (decoded.role === "admin") {
      req.user = {
        _id: null,
        name: "Admin",
        email: process.env.ADMIN_EMAIL,
        role: "admin",
      };
      req.isAdmin = true;
      return next();
    }

    const userId = decoded.userId || decoded._id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Invalid token payload" });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    req.user = user;
    req.isAdmin = false;
    next();
  } catch (error) {
    console.error(" Middleware error:", error.message);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};
