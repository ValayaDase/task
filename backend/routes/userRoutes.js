import express from 'express';
import {
  getInstructors,
  getAllUsers,
  createInstructor
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/instructors', protect, admin, getInstructors);
router.get('/', protect, admin, getAllUsers);
router.post('/instructor', protect, admin, createInstructor);

export default router;
