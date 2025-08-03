import { Course } from "../models/course.model.js";
import { CoursePurchase } from "../models/coursePurchase.model.js";
import { Lecture } from "../models/lecture.model.js";
import { User } from "../models/user.model.js";
import { Notification } from "../models/notificationModel.js";

// User submits purchase with screenshot
export const createCoursePurchase = async (req, res) => {
  console.log("Request body:", req.body);
  console.log("Uploaded file:", req.file);
  console.log("User in req:", req.user);

  try {
     const userId = req.user?._id || req.id; 
    const { courseId, courseTitle, coursePrice, phone, email, paymentId } = req.body;
    const file = req.file;

    if (!courseId || !file) {
      return res.status(400).json({ message: "Course ID and screenshot are required" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const alreadyRequested = await CoursePurchase.findOne({ userId, courseId });
    if (alreadyRequested) {
      return res.status(409).json({ message: "You already submitted a purchase request for this course." });
    }

    const screenshotUrl = `${process.env.SERVER_URL || 'http://localhost:3000'}/uploads/${file.filename}`;

    const newPurchase = await CoursePurchase.create({
      userId,
      courseId,
      courseTitle,
      coursePrice,
      phone,
      email,
      paymentId,
      screenshotUrl,  
    });

    await newPurchase.save();

    return res.status(201).json({
      success: true,
      message: "Purchase submitted for review. Please wait for verification.",
      purchaseId: newPurchase._id
    });
  } catch (error) {
    console.error("Purchase creation error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


// Admin verifies and approves purchase

export const verifyCoursePurchase = async (req, res) => {
  try {
    const { purchaseId } = req.params;

    const purchase = await CoursePurchase.findById(purchaseId)
      .populate('userId', 'name email')
      .populate('courseId', 'courseTitle');

    if (!purchase) {
      return res.status(404).json({ message: "Purchase not found" });
    }

    // Update purchase status
    purchase.isVerified = true;
    purchase.status = "completed";
    await purchase.save();

    // Send notification to student
    await Notification.create({
      userId: purchase.userId._id,
      message: `Your purchase for "${purchase.courseId.courseTitle}" has been verified by admin. You can now access the course.`,
      type: "purchase",
      metadata: {
        courseId: purchase.courseId._id,
        actionUrl: `/courses/${purchase.courseId._id}`
      }
    });

    // Update user's enrolled courses
    await User.findByIdAndUpdate(
      purchase.userId._id,
      { $addToSet: { enrolledCourses: purchase.courseId._id } }
    );

    // Update course's enrolled students
    await Course.findByIdAndUpdate(
      purchase.courseId._id,
      { $addToSet: { enrolledStudents: purchase.userId._id } }
    );

    return res.status(200).json({
      success: true,
      message: "Purchase verified and student notified"
    });

  } catch (error) {
    console.error("Purchase verification error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// User gets course details and sees if purchased
export const getCourseDetailWithPurchaseStatus = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?._id || req.id;

    console.log("Resolved userId:", userId);

    const course = await Course.findById(courseId)
      .populate("creator")
      .populate("lectures");

    if (!course) {
      return res.status(404).json({ message: "Course not found!" });
    }

    const purchase = await CoursePurchase.findOne({
      userId,
      courseId,
      status: "completed",
      isVerified: true
    });

    return res.status(200).json({
      course,
      purchased: !!purchase
    });
  } catch (error) {
    console.error("Course fetch error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};


// Admin: Get all purchases, optionally filter by status
export const getAllPurchasedCourse = async (req, res) => {
  try {
    const { status } = req.query;  // Optional query param like ?status=pending

    const filter = {};
    if (status) {
      filter.status = status;
    }

    const purchasedCourses = await CoursePurchase.find(filter)
      .sort({ createdAt: -1 })
      .populate("courseId")
      .populate("userId", "name email");

    return res.status(200).json({ success: true, purchasedCourses });
  } catch (error) {
    console.error("Fetch all purchases error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
