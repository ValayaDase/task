import Lecture from '../models/Lecture.js';

export const checkInstructorAvailability = async (
  instructorId,
  date,
  excludeLectureId = null
) => {
  try {
    const d = new Date(date);
    const startOfDay = new Date(d.setHours(0, 0, 0, 0));
    const endOfDay = new Date(d.setHours(23, 59, 59, 999));

    const query = {
      instructor: instructorId,
      date: { $gte: startOfDay, $lte: endOfDay },
      status: { $ne: 'cancelled' }
    };

    if (excludeLectureId) {
      query._id = { $ne: excludeLectureId };
    }

    const existing = await Lecture.findOne(query);
    return !existing; // true => free, false => conflict
  } catch (err) {
    console.error('Date validation error:', err.message);
    throw new Error('Error checking instructor availability');
  }
};
