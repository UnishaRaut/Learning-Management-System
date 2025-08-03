
import { Course } from "../models/course.model.js";
import { User } from "../models/user.model.js";

// GET all courses with instructor info
export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("creator", "name email") // Include instructor info
      .sort({ createdAt: -1 });

    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch courses" });
  }
};

// TOGGLE publish/unpublish
export const toggleCoursePublish = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });

    course.isPublished = !course.isPublished;
    await course.save();

    res.status(200).json({ message: "Publish status updated", course });
  } catch (error) {
    res.status(500).json({ message: "Failed to update course status" });
  }
};

// DELETE course
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });

    res.status(200).json({ message: "Course deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete course" });
  }
};
