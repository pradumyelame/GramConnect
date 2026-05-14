import express from 'express';
import {
  applyCertificate,
  getMyCertificates,
  getAllApplications,
  approveCertificate,
  rejectCertificate,
} from '../controllers/certificateController.js';
import { authMiddleware, isAdmin } from '../middlewares/auth.js';
// removed duplicate express import and unused imports

const router = express.Router();

router.post('/apply', authMiddleware, applyCertificate);
router.get('/my', authMiddleware, getMyCertificates);
router.get('/all', authMiddleware, isAdmin, getAllApplications);
router.patch('/approve/:id', authMiddleware, isAdmin, approveCertificate);
router.patch('/reject/:id', authMiddleware, isAdmin, rejectCertificate);

// Stream or redirect to certificate PDF
router.get('/pdf/:id', authMiddleware, async (req, res) => {
  try {
    const Certificate = (await import('../models/Certificate.js')).default;
    const cert = await Certificate.findById(req.params.id);
    if (!cert) return res.status(404).json({ message: 'Certificate not found' });
    if (cert.status !== 'Approved' || !cert.pdfPath) {
      return res.status(400).json({ message: 'PDF not available for this certificate' });
    }
    // Redirect to static file which is already served by server.js
    return res.redirect(cert.pdfPath);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch PDF', error: err.message });
  }
});

export default router;
