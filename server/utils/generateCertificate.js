// utils/generateCertificate.js
import Certificate from "../models/certificateModel.js";
import { User } from "../models/user.model.js";
import { Course } from "../models/course.model.js";

export const generateCertificate = async (userId, courseId) => {
  const existingCert = await Certificate.findOne({ userId, courseId });
  if (existingCert) return existingCert;

  const user = await User.findById(userId);
  const course = await Course.findById(courseId);
  if (!user || !course) throw new Error("User or course not found");

  const newCert = new Certificate({
    userId,
    userName: user.name,
    courseId,
    courseTitle: course.courseTitle,
  });

  await newCert.save();
  return newCert;
};
