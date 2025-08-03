import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./database/dbConnect.js";
import userRoute from "./routes/user.route.js"; 
import cors from "cors";
import courseRoute from "./routes/course.route.js";
import mediaRoute from "./routes/media.route.js";
import purchaseRoutes from './routes/purchaseCourse.route.js';
import courseProgressRoute from './routes/courseProgress.route.js';
import certificateRoutes from './routes/certificate.route.js'; // ✅ ADD THIS
import adminRoutes from './routes/adminRoutes.js';
import instructorRoutes from "./routes/instructor.route.js"; // ✅ Correct extension if using ES Module
import notificationRoutes from "./routes/notificationRoutes.js";
import questionRouter from "./routes/questions.js";

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
    origin:  ['http://localhost:5000', 'http://localhost:5173'],
    credentials: true,
}));

app.use('/uploads', express.static('uploads'));
// ✅ Routes
app.use("/api/notifications", notificationRoutes);
app.use("/api/v1/media", mediaRoute);
app.use("/api/v1/user", userRoute);
app.use("/api/v1/course", courseRoute);
app.use('/api/v1/purchase', purchaseRoutes);
app.use("/api/v1/progress", courseProgressRoute);
app.use("/api/v1/certificates", certificateRoutes); 
app.use('/certificates', express.static('public/certificates'));
app.use('/api', questionRouter);
// ✅ ADD THIS LINE
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/instructor", instructorRoutes); 
// Basic test route
app.get("/home", (req, res) => {
   res.status(200).json({
      success: true,
      message: "Hello, I'm backend bot"
   });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Internal Server Error" });
});

app.listen(PORT, () => {
   console.log(`Server listening at port ${PORT}`);
});
