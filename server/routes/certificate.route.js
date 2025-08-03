import express from 'express';
import { 
  issueCertificateIfNotExists,
  getUserCertificates,
  getCertificateById,
  downloadCertificatePDF,
  verifyCertificate,
  generateCertificatesForCourse,
  getCertificateByCode
} from '../controller/certificateController.js';
import { isAuthenticated } from '../middlewares/isAuthenticated.js';

const router = express.Router();

// Certificate routes
router.post('/issue', isAuthenticated, issueCertificateIfNotExists);
router.get('/user/certificates', isAuthenticated, getUserCertificates);
router.get('/:certificateId', isAuthenticated, getCertificateById);
router.get('/:certificateId/download', isAuthenticated, downloadCertificatePDF);
router.get('/public/verify/:verificationCode', verifyCertificate);
router.post('/batch/:courseId', isAuthenticated, generateCertificatesForCourse);
router.get('/public/code/:verificationCode', getCertificateByCode);

export default router;