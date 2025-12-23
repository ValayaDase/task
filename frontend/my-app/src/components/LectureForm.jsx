import { useEffect, useState } from 'react';
import api from '../utils/api';
import Button from './Button';
import { formatDateForInput } from '../utils/helpers';
import toast from 'react-hot-toast';

const LectureForm = ({ lecture, selectedCourse, onSubmit, onCancel }) => {
  const [instructors, setInstructors] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    course: '',
    instructor: '',
    batchName: '',
    date: '',
    startTime: '09:00',
    endTime: '10:00',
    status: 'scheduled'
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [instRes, courseRes] = await Promise.all([
          api.get('/users/instructors'),
          api.get('/courses')
        ]);
        setInstructors(instRes.data);
        setCourses(courseRes.data);
      } catch {
        toast.error('Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    if (lecture) {
      setForm({
        course: lecture.course?._id || '',
        instructor: lecture.instructor?._id || '',
        batchName: lecture.batchName || '',
        date: formatDateForInput(lecture.date),
        startTime: lecture.startTime,
        endTime: lecture.endTime,
        status: lecture.status
      });
    } else if (selectedCourse) {
      setForm((p) => ({ ...p, course: selectedCourse._id }));
    }
  }, [lecture, selectedCourse]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.endTime <= form.startTime) {
      toast.error('End time must be after start time');
      return;
    }
    onSubmit(form);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-sm">
      <div>
        <label className="block mb-1 font-semibold text-gray-700">
          Course *
        </label>
        <select
          className="input-field"
          name="course"
          value={form.course}
          onChange={handleChange}
          required
          disabled={!!selectedCourse}
        >
          <option value="">Select course</option>
          {courses.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name} ({c.level})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block mb-1 font-semibold text-gray-700">
          Batch Name *
        </label>
        <input
          className="input-field"
          name="batchName"
          value={form.batchName}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold text-gray-700">
          Instructor *
        </label>
        <select
          className="input-field"
          name="instructor"
          value={form.instructor}
          onChange={handleChange}
          required
        >
          <option value="">Select instructor</option>
          {instructors.map((i) => (
            <option key={i._id} value={i._id}>
              {i.name} ({i.email})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block mb-1 font-semibold text-gray-700">
          Date *
        </label>
        <input
          type="date"
          className="input-field"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
          min={formatDateForInput(new Date())}
        />
      </div>

      <div className="flex gap-3">
        <div className="flex-1">
          <label className="block mb-1 font-semibold text-gray-700">
            Start Time *
          </label>
          <input
            type="time"
            className="input-field"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            required
          />
        </div>
        <div className="flex-1">
          <label className="block mb-1 font-semibold text-gray-700">
            End Time *
          </label>
          <input
            type="time"
            className="input-field"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {lecture && (
        <div>
          <label className="block mb-1 font-semibold text-gray-700">
            Status
          </label>
          <select
            className="input-field"
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      )}

      <div className="flex gap-2 pt-2">
        <Button type="submit" variant="primary" className="flex-1">
          {lecture ? 'Update Lecture' : 'Schedule Lecture'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default LectureForm;
