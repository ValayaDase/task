import express from 'express';
import {
  getLectures,
  getLecturesByCourse,
  getMyLectures,
  createLecture,
  updateLecture,
  deleteLecture
} from '../controllers/lectureController.js';
import { protect, admin, instructor } from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin: all lectures, create
router
  .route('/')
  .get(protect, admin, getLectures)
  .post(protect, admin, createLecture);

// Instructor/Admin: own lectures
router.get('/my-lectures', protect, instructor, getMyLectures);

// By course
router.get('/course/:courseId', protect, getLecturesByCourse);

// Admin: update/delete
router
  .route('/:id')
  .put(protect, admin, updateLecture)
  .delete(protect, admin, deleteLecture);

export default router;
