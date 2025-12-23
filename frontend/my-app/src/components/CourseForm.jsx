import { useEffect, useState } from 'react';
import Button from './Button';

const CourseForm = ({ course, onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    name: '',
    level: 'Beginner',
    description: '',
    image: ''
  });

  useEffect(() => {
    if (course) {
      setForm({
        name: course.name || '',
        level: course.level || 'Beginner',
        description: course.description || '',
        image: course.image || ''
      });
    }
  }, [course]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-sm">
      <div>
        <label className="block mb-1 font-semibold text-gray-700">
          Name *
        </label>
        <input
          className="input-field"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold text-gray-700">
          Level *
        </label>
        <select
          className="input-field"
          name="level"
          value={form.level}
          onChange={handleChange}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      <div>
        <label className="block mb-1 font-semibold text-gray-700">
          Description *
        </label>
        <textarea
          className="input-field"
          rows="3"
          name="description"
          value={form.description}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold text-gray-700">
          Image URL
        </label>
        <input
          className="input-field"
          name="image"
          value={form.image}
          onChange={handleChange}
        />
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" variant="primary" className="flex-1">
          {course ? 'Update Course' : 'Create Course'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default CourseForm;
