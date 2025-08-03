import Certificate from '../models/certificateModel.js';
import { User } from '../models/user.model.js';
import { Course } from '../models/course.model.js';
import { CourseProgress } from '../models/courseProgress.js';
import { generateCertificatePDF } from '../services/pdfGenerator.js';

import fs from 'fs';

//  Helper function to get user and course details
async function getUserAndCourseDetails(userId, courseId) {
  const [user, course] = await Promise.all([
    User.findById(userId).select('name email'),
    Course.findById(courseId).select('courseTitle') // Changed from 'title' to 'courseTitle'
  ]);

  if (!user) throw new Error('User not found');
  if (!course) throw new Error('Course not found');
  if (!course.courseTitle) throw new Error('Course title not found'); // More specific error

  return {
    userName: user.name,
    userEmail: user.email,
    courseTitle: course.courseTitle // Ensure we're using the correct field name
  };
}

// Generate or get existing certificate
export const generateCertificate = async (userId, courseId) => {
  const existingCert = await Certificate.findOne({ userId, courseId });
  if (existingCert) {
    existingCert.wasNew = false;
    return existingCert;
  }

  const progress = await CourseProgress.findOne({ userId, courseId });
  if (!progress?.completed) throw new Error('Course not completed');

  const { userName, courseTitle } = await getUserAndCourseDetails(userId, courseId);
   console.log("DEBUG: courseTitle:", courseTitle);

  const certificate = new Certificate({
    userId,
    courseId,
    userName,
    courseTitle,
    verificationCode: `CERT-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    issuedAt: new Date()
  });

  const pdfBuffer = await generateCertificatePDF({
    userName,
    courseTitle,
    date: certificate.issuedAt,
    verificationCode: certificate.verificationCode
  });

  const pdfPath = `certificates/${userId}_${courseId}_${Date.now()}.pdf`;
  fs.writeFileSync(`./public/${pdfPath}`, pdfBuffer);

  certificate.pdfUrl = `/${pdfPath}`;
  await certificate.save();
  certificate.wasNew = true;

  return certificate;
};

//  Issue certificate if not already issued
export const issueCertificateIfNotExists = async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = req.id;

    const certificate = await generateCertificate(userId, courseId);
    res.status(200).json({
      message: certificate.wasNew ? 'Certificate issued' : 'Certificate already exists',
      certificate
    });
  } catch (error) {
    res.status(500).json({
      message: 'Error issuing certificate',
      error: error.message
    });
  }
};

//  Download certificate PDF
export const downloadCertificatePDF = async (req, res) => {
  try {
    const { certificateId } = req.params;
    const certificate = await Certificate.findById(certificateId);

    if (!certificate) {
      return res.status(404).json({ message: 'Certificate not found' });
    }

    const pdfBuffer = await generateCertificatePDF({
      userName: certificate.userName,
      courseTitle: certificate.courseTitle,
      date: certificate.issuedAt,
      verificationCode: certificate.verificationCode
    });

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=${certificate.userName.replace(/\s+/g, '_')}_Certificate.pdf`,
      'Access-Control-Expose-Headers': 'Content-Disposition',
      'Content-Length': pdfBuffer.length
    });

    res.send(pdfBuffer);
  } catch (error) {
    console.error('PDF generation error:', error);
    res.status(500).json({
      message: 'Failed to generate certificate PDF',
      error: error.message
    });
  }
};

//  Get all certificates for a user
export const getUserCertificates = async (req, res) => {
  try {
    const userId = req.user._id; // ✅ FIXED

    const certificates = await Certificate.find({ userId })
      .sort({ createdAt: -1 })
      .populate('courseId', 'title thumbnail');

    res.status(200).json({ certificates });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch certificates",
      error: error.message
    });
  }
};


//  Get a specific certificate by ID
export const getCertificateById = async (req, res) => {
  try {
    const { certificateId } = req.params;
    const certificate = await Certificate.findById(certificateId)
      .populate('userId', 'name email')
      .populate('courseId', 'title description');

    if (!certificate) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    res.status(200).json({ certificate });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving certificate",
      error: error.message
    });
  }
};

//  Verify certificate
export const verifyCertificate = async (req, res) => {
  try {
    const { verificationCode } = req.params;
    const certificate = await Certificate.findOne({ verificationCode })
      .populate('userId', 'name')
      .populate('courseId', 'title');

    if (!certificate) {
      return res.status(404).json({
        valid: false,
        message: "Certificate not found"
      });
    }

    res.status(200).json({
      valid: true,
      certificate: {
        userName: certificate.userName,
        courseTitle: certificate.courseTitle,
        issuedAt: certificate.issuedAt,
        verificationUrl: `${process.env.FRONTEND_URL}/verify/${verificationCode}`
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Verification failed",
      error: error.message
    });
  }
};

//  Batch generation
export const generateCertificatesForCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    const completions = await CourseProgress.find({
      courseId,
      completed: true
    }).select('userId');

    if (completions.length === 0) {
      return res.status(404).json({
        message: "No users have completed this course yet"
      });
    }

    const results = await Promise.allSettled(
      completions.map(progress =>
        generateCertificate(progress.userId, courseId)
      )
    );

    const successful = results.filter(r => r.status === 'fulfilled').length;
    const failed = results.filter(r => r.status === 'rejected').length;

    res.status(200).json({
      message: `Generated ${successful} certificates, ${failed} failed`,
      totalUsers: completions.length,
      certificatesGenerated: successful,
      certificatesFailed: failed
    });
  } catch (error) {
    res.status(500).json({
      message: "Batch generation failed",
      error: error.message
    });
  }
};

//  Get certificate by verification code (public endpoint)
export const getCertificateByCode = async (req, res) => {
  try {
    const { verificationCode } = req.params;
    const certificate = await Certificate.findOne({ verificationCode })
      .select('-__v -_id -updatedAt')
      .lean();

    if (!certificate) {
      return res.status(404).json({
        valid: false,
        message: "Certificate not found"
      });
    }

    res.status(200).json({
      valid: true,
      certificate
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving certificate",
      error: error.message
    });
  }
};
