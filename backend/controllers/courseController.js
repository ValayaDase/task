import Course from '../models/Course.js';
import Lecture from '../models/Lecture.js';

// PRIVATE – all users
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find({})
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    return res.json(courses);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate(
      'createdBy',
      'name email'
    );
    if (!course) return res.status(404).json({ message: 'Course not found' });
    return res.json(course);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ADMIN – create
export const createCourse = async (req, res) => {
  try {
    const { name, level, description, image } = req.body;

    const course = await Course.create({
      name,
      level,
      description,
      image: image || '/uploads/default-course.jpg',
      createdBy: req.user._id
    });

    return res.status(201).json(course);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ADMIN – update
export const updateCourse = async (req, res) => {
  try {
    const { name, level, description, image } = req.body;
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    course.name = name || course.name;
    course.level = level || course.level;
    course.description = description || course.description;
    course.image = image || course.image;

    const updated = await course.save();
    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ADMIN – delete (also remove lectures)
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    await Lecture.deleteMany({ course: course._id });
    await course.deleteOne();

    return res.json({ message: 'Course and its lectures deleted' });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
