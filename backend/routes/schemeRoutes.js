import express from 'express';
import {
  addScheme,
  updateScheme,
  getAllSchemes,
  getSchemeById,
  checkEligibility,
  deleteScheme
} from '../controllers/schemeController.js';

import { authMiddleware, isAdmin } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', getAllSchemes); // GET all schemes
router.get('/:id', getSchemeById); // GET one scheme by ID
router.post('/', authMiddleware, isAdmin, addScheme); // CREATE new scheme
router.put('/:id', authMiddleware, isAdmin, updateScheme); // UPDATE a scheme
router.delete('/:id', authMiddleware, isAdmin, deleteScheme); // DELETE a scheme
router.post('/check-eligibility', checkEligibility); // Check eligibility

export default router;
