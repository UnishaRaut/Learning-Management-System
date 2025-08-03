import { CourseProgress } from "../models/courseProgress.js";
import { Course } from "../models/course.model.js";
import { generateCertificate } from "../controller/certificateController.js";

// @desc Get course progress for a specific user
export const getCourseProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const courseDetails = await Course.findById(courseId).populate("lectures");
    if (!courseDetails) {
      return res.status(404).json({ message: "Course not found" });
    }

    let courseProgress = await CourseProgress.findOne({
      courseId,
      userId,
    });

    const totalLectures = courseDetails.lectures.length;
    const viewedLectures = courseProgress
      ? courseProgress.lectureProgress.filter((l) => l.viewed).length
      : 0;

    const progressPercentage =
      totalLectures === 0
        ? 0
        : Math.round((viewedLectures / totalLectures) * 100);

    return res.status(200).json({
      data: {
        courseDetails,
        progress: courseProgress ? courseProgress.lectureProgress : [],
        completed: courseProgress ? courseProgress.completed : false,
        progressPercentage,
      },
    });
  } catch (error) {
    console.error("Error in getCourseProgress:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching course progress" });
  }
};

// @desc Update progress of a single lecture (only when watched sufficiently)
export const updateLectureProgress = async (req, res) => {
  try {
    const { courseId, lectureId } = req.params;
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    // Verify the lecture exists in the course
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Convert IDs to strings for safe comparison
    const lectureIdStr = lectureId.toString();
    const courseLectureIdsStr = course.lectures.map((id) => id.toString());

    if (!courseLectureIdsStr.includes(lectureIdStr)) {
      return res
        .status(400)
        .json({ message: "Lecture not part of this course" });
    }

    let courseProgress = await CourseProgress.findOne({ courseId, userId });

    if (!courseProgress) {
      courseProgress = new CourseProgress({
        userId,
        courseId,
        completed: false,
        lectureProgress: [],
      });
    }

    // Check if lecture is already marked as viewed
    const existingProgress = courseProgress.lectureProgress.find(
      (lecture) => lecture.lectureId.toString() === lectureIdStr
    );

    if (existingProgress && existingProgress.viewed) {
      return res
        .status(200)
        .json({ message: "Lecture already marked as completed" });
    }

    // Update or add lecture progress
    if (existingProgress) {
      existingProgress.viewed = true;
    } else {
      courseProgress.lectureProgress.push({ lectureId, viewed: true });
    }

    // Check if all lectures are now completed
    const viewedLectureIds = courseProgress.lectureProgress
      .filter((l) => l.viewed)
      .map((l) => l.lectureId.toString());

    const allViewed = courseLectureIdsStr.every((id) =>
      viewedLectureIds.includes(id)
    );
    courseProgress.completed = allViewed;

    try {
      await courseProgress.save();
    } catch (saveError) {
      console.error("Failed to save course progress:", saveError);
      return res.status(500).json({ message: "Failed to save progress" });
    }

    // Generate certificate if course is completed
    if (allViewed) {
      try {
        await generateCertificate(userId, courseId);
      } catch (certError) {
        console.error("Certificate generation failed:", certError);
      }
    }

    return res
      .status(200)
      .json({ message: "Lecture progress updated successfully." });
  } catch (error) {
    console.error("Error in updateLectureProgress:", error);
    res
      .status(500)
      .json({ message: "Server error while updating lecture progress" });
  }
};

// @desc Get all course progress for a user
export const getAllCourseProgress = async (req, res) => {
  try {
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const progressList = await CourseProgress.find({ userId }).populate({
      path: "courseId",
      populate: { path: "lectures" },
    });

    const formatted = progressList.map((progress) => {
      const totalLectures = progress.courseId.lectures.length;
      const viewed = progress.lectureProgress.filter((l) => l.viewed).length;

      return {
        course: progress.courseId,
        progress: progress.lectureProgress,
        completed: progress.completed,
        progressPercentage:
          totalLectures === 0 ? 0 : Math.round((viewed / totalLectures) * 100),
      };
    });

    return res.status(200).json({ data: formatted });
  } catch (error) {
    console.error("Error in getAllCourseProgress:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching all course progress" });
  }
};

// @desc Mark entire course as completed
export const markAsCompleted = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    let courseProgress = await CourseProgress.findOne({ courseId, userId });

    if (!courseProgress) {
      courseProgress = new CourseProgress({
        userId,
        courseId,
        completed: true,
        lectureProgress: course.lectures.map((id) => ({
          lectureId: id,
          viewed: true,
        })),
      });
    } else {
      courseProgress.lectureProgress = course.lectures.map((id) => ({
        lectureId: id,
        viewed: true,
      }));
      courseProgress.completed = true;
    }

    try {
      await courseProgress.save();
    } catch (saveError) {
      console.error("Failed to save course progress:", saveError);
      return res.status(500).json({ message: "Failed to save progress" });
    }

    // Generate certificate
    const certificate = await generateCertificate(userId, courseId);

    return res.status(200).json({
      message: "Course marked as completed.",
      certificate,
    });
  } catch (error) {
    console.error("Error in markAsCompleted:", error);
    res
      .status(500)
      .json({ message: "Server error while marking as completed" });
  }
};

// @desc Mark entire course as not completed
export const markAsInCompleted = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?._id || req.id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    let courseProgress = await CourseProgress.findOne({ courseId, userId });

    if (!courseProgress) {
      return res.status(404).json({ message: "Course progress not found" });
    }

    courseProgress.lectureProgress = courseProgress.lectureProgress.map(
      (lecture) => ({
        ...lecture.toObject(),
        viewed: false,
      })
    );
    courseProgress.completed = false;

    try {
      await courseProgress.save();
    } catch (saveError) {
      console.error("Failed to save course progress:", saveError);
      return res.status(500).json({ message: "Failed to save progress" });
    }

    return res.status(200).json({ message: "Course marked as incompleted." });
  } catch (error) {
    console.error("Error in markAsInCompleted:", error);
    res
      .status(500)
      .json({ message: "Server error while marking as incompleted" });
  }
};
