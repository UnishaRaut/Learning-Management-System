import { Course } from "../models/course.model.js";
import { Lecture } from "../models/lecture.model.js";
import {
  deleteMediaFromCloudinary,
  deleteVideoFromCloudinary,
  uploadMedia,
} from "../utils/cloudinary.js";

// Create Course
export const createCourse = async (req, res) => {
  try {
    const { courseTitle, category } = req.body;
    const userId = req.user?._id || req.id;

    if (!courseTitle || !category) {
      return res.status(400).json({
        message: "Course title and category are required.",
      });
    }

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const course = await Course.create({
      courseTitle,
      category,
      creator: userId,
    });

    return res.status(201).json({
      message: "Course created successfully.",
      course,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to create course" });
  }
};

export const searchCourse = async (req, res) => {
  try {
    const { query = "", categories = [], levels = [], sortByPrice = "" } = req.query;
    console.log("Filters:", { categories, levels });

    // create search query
    const searchCriteria = {
      isPublished: true,
      $or: [
        { courseTitle: { $regex: query, $options: "i" } },
        { subTitle: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
      ],
    };

    // if categories selected
    if (categories.length > 0) {
      searchCriteria.category = { $in: Array.isArray(categories) ? categories : [categories] };
    }

    // if levels selected
    if (levels.length > 0) {
      searchCriteria.courseLevel = { $in: Array.isArray(levels) ? levels : [levels] };
    }

    // define sorting order
    const sortOptions = {};
    if (sortByPrice === "low") {
      sortOptions.coursePrice = 1;
    } else if (sortByPrice === "high") {
      sortOptions.coursePrice = -1;
    }

    let courses = await Course.find(searchCriteria)
      .populate({ path: "creator", select: "name photoURL" })
      .sort(sortOptions);

    return res.status(200).json({
      success: true,
      courses: courses || [],
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to search courses" });
  }
};

export const getPublishedCourse = async (req, res) => {
  try {
    const { levels } = req.query;
    const filter = { isPublished: true };
    
    if (levels?.length) {
      filter.courseLevel = { $in: Array.isArray(levels) ? levels : [levels] };
    }

    const courses = await Course.find(filter).populate({
      path: "creator",
      select: "name photoURL",
    });
    
    if (!courses) {
      return res.status(404).json({ message: "Course not found" });
    }
    return res.status(200).json({ courses });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to get published courses" });
  }
};

// Get Courses by Creator
export const getCreatorCourses = async (req, res) => {
  try {
    const userId = req.user?._id || req.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const courses = await Course.find({ creator: userId });
    if (!courses) {
      return res.status(404).json({
        courses: [],
        message: "Course not found",
      });
    }
    return res.status(200).json({
      courses: courses || [],
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to fetch courses" });
  }
};

// Edit Course
export const editCourse = async (req, res) => {
  try {
    const courseId = req.params.courseId;
    const {
      courseTitle,
      subTitle,
      description,
      category,
      courseLevel,
      coursePrice,
    } = req.body;
    const thumbnail = req.file;

    let course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found!" });
    }

    let courseThumbnail;
    if (thumbnail) {
      if (course.courseThumbnail) {
        const publicId = course.courseThumbnail.split("/").pop().split(".")[0];
        await deleteMediaFromCloudinary(publicId);
      }
      courseThumbnail = await uploadMedia(thumbnail.path);
    }

    const updateData = {
      courseTitle,
      subTitle,
      description,
      category,
      courseLevel,
      coursePrice,
      courseThumbnail: courseThumbnail?.secure_url,
    };

    course = await Course.findByIdAndUpdate(courseId, updateData, {
      new: true,
    });

    return res.status(200).json({
      message: "Course updated successfully.",
      course,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to update course" });
  }
};

// Get Course by ID
export const getCourseById = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    return res.status(200).json({ course });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to get course" });
  }
};

// Create Lecture
export const createLecture = async (req, res) => {
  try {
    const { lectureTitle } = req.body;
    const { courseId } = req.params;

    if (!lectureTitle || !courseId) {
      return res
        .status(400)
        .json({ message: "Lecture title and course ID required" });
    }

    const lecture = await Lecture.create({ lectureTitle });

    const course = await Course.findById(courseId);
    if (course) {
      course.lectures.push(lecture._id);
      await course.save();
    }

    return res.status(201).json({
      lecture,
      message: "Lecture added successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to create lecture" });
  }
};

// Get All Lectures of a Course
export const getCourseLecture = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId).populate("lectures");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    return res.status(200).json({ lectures: course.lectures });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to get lectures" });
  }
};

// Edit Lecture
export const editLecture = async (req, res) => {
  try {
    const { lectureTitle, videoInfo, isPreviewFree } = req.body;
    const { courseId, lectureId } = req.params;

    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    if (lectureTitle) lecture.lectureTitle = lectureTitle;
    if (videoInfo?.videoUrl) lecture.videoUrl = videoInfo.videoUrl;
    if (videoInfo?.publicId) lecture.publicId = videoInfo.publicId;
    if (isPreviewFree) lecture.isPreviewFree = isPreviewFree;

    await lecture.save();

    const course = await Course.findById(courseId);
    if (course && !course.lectures.includes(lecture._id)) {
      course.lectures.push(lecture._id);
      await course.save();
    }

    return res.status(200).json({
      lecture,
      message: "Lecture updated successfully.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to edit lecture" });
  }
};

// Delete Lecture
export const removeLecture = async (req, res) => {
  try {
    const { lectureId } = req.params;

    const lecture = await Lecture.findByIdAndDelete(lectureId);
    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found!" });
    }

    if (lecture.publicId) {
      await deleteVideoFromCloudinary(lecture.publicId);
    }

    await Course.updateOne(
      { lectures: lectureId },
      { $pull: { lectures: lectureId } }
    );

    return res.status(200).json({ message: "Lecture removed successfully." });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to remove lecture" });
  }
};

// Get Lecture by ID
export const getLectureById = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found!" });
    }
    return res.status(200).json({ lecture });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to get lecture by id" });
  }
};

//publish and unpublish course logic
export const togglePublishCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found!" });
    }

    // Validate course can be published
    if (!course.isPublished) {
      const requiredFields = [
        course.courseTitle,
        course.subTitle,
        course.description,
        course.category,
        course.courseLevel,
        course.courseThumbnail,
        course.lectures?.length > 0,
      ];

      if (requiredFields.some((field) => !field)) {
        return res.status(400).json({
          message:
            "Course must have title, description, thumbnail, and at least one lecture before publishing",
        });
      }
    }

    // Toggle the published status
    course.isPublished = !course.isPublished;
    await course.save();

    return res.status(200).json({
      message: `Course ${
        course.isPublished ? "published" : "unpublished"
      } successfully`,
      isPublished: course.isPublished,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to update publish status" });
  }
};

// Add Review to a Course
export const addCourseReview = async (req, res) => {
  try {
    console.log("Review body:", req.body);
    const { rating, comment } = req.body;
    const { courseId } = req.params;
    const userId = req.user?._id || req.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Check if user is enrolled
    const isEnrolled = course.enrolledStudents.includes(userId);
    if (!isEnrolled) {
      return res.status(403).json({ message: "Only enrolled users can review this course" });
    }

    // Check if user already reviewed
    const alreadyReviewed = course.reviews.find(
      (review) => review.user.toString() === userId.toString()
    );

    if (alreadyReviewed) {
      // Update existing review
      alreadyReviewed.rating = rating;
      alreadyReviewed.comment = comment;
    } else {
      // Add new review (only once)
      course.reviews.push({ user: userId, rating, comment });
    }

    // Update average rating
    const totalRating = course.reviews.reduce(
      (sum, review) => sum + review.rating,
      0
    );
    course.averageRating = totalRating / course.reviews.length;

    await course.save();

    return res.status(200).json({ message: "Review added/updated successfully", course });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to add review" });
  }
};

// Get all reviews for a course
export const getCourseReviews = async (req, res) => {
  try {
    const { courseId } = req.params;

    const course = await Course.findById(courseId)
      .select("reviews averageRating")
      .populate("reviews.user", "name email"); 

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    return res.status(200).json({
      reviews: course.reviews || [],
      averageRating: course.averageRating || 0,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to fetch reviews" });
  }
};

export const updateReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { courseId } = req.params;
    const userId = req.user?._id || req.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Validate rating
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // Find the user's review
    const userReview = course.reviews.find(
      (review) => review.user.toString() === userId.toString()
    );

    if (!userReview) {
      return res.status(404).json({ message: "Review not found" });
    }

    // Update the review
    userReview.rating = rating;
    userReview.comment = comment;
    userReview.updatedAt = Date.now();

    // Recalculate average rating
    const totalRating = course.reviews.reduce(
      (sum, review) => sum + review.rating,
      0
    );
    course.averageRating = totalRating / course.reviews.length;

    await course.save();

    return res.status(200).json({
      message: "Review updated successfully",
      review: userReview,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to update review" });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.user?._id || req.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const newReviews = course.reviews.filter(
      (review) => review.user.toString() !== userId.toString()
    );

    if (newReviews.length === course.reviews.length) {
      return res.status(404).json({ message: "Review not found" });
    }

    course.reviews = newReviews;

    // Recalculate average
    const totalRating = course.reviews.reduce((acc, rev) => acc + rev.rating, 0);
    course.averageRating =
      course.reviews.length > 0 ? totalRating / course.reviews.length : 0;

    await course.save();
    return res.status(200).json({ message: "Review deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to delete review" });
  }
};

// For instructors: fetch courses created by logged-in instructor
export const getCoursesForInstructor = async (req, res) => {
  try {
    const { levels, isPublished } = req.query;
    const userId = req.user?._id || req.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const filter = { creator: userId };

    if (levels?.length) {
      filter.courseLevel = { $in: Array.isArray(levels) ? levels : [levels] };
    }

    if (isPublished !== undefined) {
      filter.isPublished = isPublished === "true";
    }

    const courses = await Course.find(filter).populate("creator", "name email");
    return res.status(200).json({ success: true, courses });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to fetch instructor's courses" });
  }
};

// For admins: fetch all courses
export const getCoursesForAdmin = async (req, res) => {
  try {
    const { levels, isPublished } = req.query;
    const filter = {};

    if (levels?.length) {
      filter.courseLevel = { $in: Array.isArray(levels) ? levels : [levels] };
    }

    if (isPublished !== undefined) {
      filter.isPublished = isPublished === "true";
    }

    const courses = await Course.find(filter).populate("creator", "name email");
    return res.status(200).json({ success: true, courses });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to fetch all courses" });
  }
};
