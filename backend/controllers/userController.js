import User from '../models/User.js';

// ADMIN – list all instructors
export const getInstructors = async (req, res) => {
  try {
    const instructors = await User.find({ role: 'instructor' }).select('-password');
    return res.json(instructors);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ADMIN – list all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// ADMIN – create new instructor
export const createInstructor = async (req, res) => {
  try {
    const { name, email, password, phone, expertise } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    const instructor = await User.create({
      name,
      email,
      password,
      role: 'instructor',
      phone,
      expertise: Array.isArray(expertise)
        ? expertise
        : (expertise || []).map((e) => e.trim())
    });

    return res.status(201).json({
      _id: instructor._id,
      name: instructor.name,
      email: instructor.email,
      role: instructor.role,
      phone: instructor.phone,
      expertise: instructor.expertise
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
