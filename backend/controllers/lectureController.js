import Lecture from '../models/Lecture.js';
import { checkInstructorAvailability } from '../utils/dateValidator.js';

// ADMIN – all lectures
export const getLectures = async (req, res) => {
  try {
    const lectures = await Lecture.find({})
      .populate('course', 'name level')
      .populate('instructor', 'name email')
      .sort({ date: 1 });

    return res.json(lectures);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// PRIVATE – by course
export const getLecturesByCourse = async (req, res) => {
  try {
    const lectures = await Lecture.find({ course: req.params.courseId })
      .populate('instructor', 'name email')
      .sort({ date: 1 });

    return res.json(lectures);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// INSTRUCTOR/ADMIN – my lectures
export const getMyLectures = async (req, res) => {
  try {
    const lectures = await Lecture.find({ instructor: req.user._id })
      .populate('course', 'name level description image')
      .sort({ date: 1 });

    return res.json(lectures);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ADMIN – create lecture with conflict check
export const createLecture = async (req, res) => {
  try {
    const { course, instructor, batchName, date, startTime, endTime } = req.body;

    const available = await checkInstructorAvailability(instructor, date);
    if (!available) {
      return res.status(400).json({
        message:
          'Instructor is already assigned to another lecture on this date'
      });
    }

    const lecture = await Lecture.create({
      course,
      instructor,
      batchName,
      date,
      startTime,
      endTime
    });

    const populated = await Lecture.findById(lecture._id)
      .populate('course', 'name level')
      .populate('instructor', 'name email');

    return res.status(201).json(populated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ADMIN – update lecture with conflict check
export const updateLecture = async (req, res) => {
  try {
    const { course, instructor, batchName, date, startTime, endTime, status } =
      req.body;

    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ message: 'Lecture not found' });

    const instructorChanged =
      instructor && instructor !== lecture.instructor.toString();
    const dateChanged =
      date && new Date(date).getTime() !== lecture.date.getTime();

    if (instructorChanged || dateChanged) {
      const instructorToCheck = instructor || lecture.instructor;
      const dateToCheck = date || lecture.date;

      const available = await checkInstructorAvailability(
        instructorToCheck,
        dateToCheck,
        lecture._id
      );
      if (!available) {
        return res.status(400).json({
          message:
            'Instructor is already assigned to another lecture on this date'
        });
      }
    }

    lecture.course = course || lecture.course;
    lecture.instructor = instructor || lecture.instructor;
    lecture.batchName = batchName || lecture.batchName;
    lecture.date = date || lecture.date;
    lecture.startTime = startTime || lecture.startTime;
    lecture.endTime = endTime || lecture.endTime;
    lecture.status = status || lecture.status;

    const updated = await lecture.save();

    const populated = await Lecture.findById(updated._id)
      .populate('course', 'name level')
      .populate('instructor', 'name email');

    return res.json(populated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ADMIN – delete lecture
export const deleteLecture = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ message: 'Lecture not found' });

    await lecture.deleteOne();
    return res.json({ message: 'Lecture deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
