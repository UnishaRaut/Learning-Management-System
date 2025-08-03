import { Course } from "../models/course.model.js";
import { CoursePurchase } from "../models/coursePurchase.model.js";

export const getInstructorDashboardStats = async (req, res) => {
  try {
    const instructorId = req.user?._id || req.id;
    if (!instructorId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Populate enrolledStudents with name and email
    const courses = await Course.find({ creator: instructorId }).populate(
      "enrolledStudents",
      "name email"
    ); 

    const courseIds = courses.map((c) => c._id);

    const purchases = await CoursePurchase.find({
      courseId: { $in: courseIds },
      status: "completed",
      isVerified: true,
    });

    const totalCourses = courses.length;
    const totalSales = purchases.length;
    const totalRevenue = purchases.reduce(
      (sum, p) => sum + (Number(p.coursePrice) || 0),
      0
    );

    const totalStudents = new Set(purchases.map((p) => p.userId.toString()))
      .size;

   res.status(200).json({
  success: true,
  totalCourses,
  totalSales,
  totalRevenue,
  totalStudents,
  courses: courses.map((course) => ({
    title: course.courseTitle,
    enrolled: course.enrolledStudents?.length || 0,
    enrolledStudents: (course.enrolledStudents || []).map((student) => ({
      name: student.name,
      email: student.email,
    })),
  })),
});

  } catch (err) {
    console.error("Instructor Dashboard Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
