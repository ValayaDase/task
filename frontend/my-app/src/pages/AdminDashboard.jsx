import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import {
  FaBook,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaPlus,
  FaUsers
} from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Button from '../components/Button';
import Modal from '../components/Modal';
import CourseCard from '../components/CourseCard';
import CourseForm from '../components/CourseForm';
import LectureForm from '../components/LectureForm';
import LectureList from '../components/LectureList';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { isPastDate } from '../utils/helpers';

/* ---------------- Root Admin Layout ---------------- */

const AdminDashboard = () => {
  return (
    <div className="app-container">
      <Navbar />
      <div className="dashboard-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<AdminHome />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/lectures" element={<LecturesPage />} />
            <Route path="/instructors" element={<InstructorsPage />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;

/* ---------------- Dashboard Home ---------------- */

const AdminHome = () => {
  const [stats, setStats] = useState({
    courses: 0,
    lectures: 0,
    instructors: 0,
    upcomingLectures: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [coursesRes, lecturesRes, instRes] = await Promise.all([
          api.get('/courses'),
          api.get('/lectures'),
          api.get('/users/instructors')
        ]);
        const lectures = lecturesRes.data;
        const upcoming = lectures.filter(
          (l) => !isPastDate(l.date) && l.status === 'scheduled'
        ).length;

        setStats({
          courses: coursesRes.data.length,
          lectures: lectures.length,
          instructors: instRes.data.length,
          upcomingLectures: upcoming
        });
      } catch {
        toast.error('Failed to load stats');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div>Loading...</div>;

  const cards = [
    { title: 'Courses', value: stats.courses, icon: FaBook, color: 'bg-sky-500' },
    {
      title: 'Lectures',
      value: stats.lectures,
      icon: FaCalendarAlt,
      color: 'bg-emerald-500'
    },
    {
      title: 'Instructors',
      value: stats.instructors,
      icon: FaUsers,
      color: 'bg-purple-500'
    },
    {
      title: 'Upcoming',
      value: stats.upcomingLectures,
      icon: FaChalkboardTeacher,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="animate-fadeIn">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">
        Admin Dashboard
      </h1>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        {cards.map((c) => (
          <div
            key={c.title}
            className="bg-white rounded-xl shadow card-hover p-4 flex items-center justify-between"
          >
            <div>
              <div className="text-xs text-gray-500">{c.title}</div>
              <div className="text-2xl font-bold text-gray-800">
                {c.value}
              </div>
            </div>
            <div
              className={`w-10 h-10 rounded-lg ${c.color} text-white flex items-center justify-center`}
            >
              <c.icon size={18} />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow p-6 text-sm">
        <div className="font-semibold text-gray-800 mb-2">Quick tips</div>
        <ul className="list-disc pl-5 space-y-1 text-gray-600">
          <li>Create courses first from the Courses section.</li>
          <li>Then schedule lectures and assign instructors.</li>
          <li>System will prevent assigning an instructor twice on same date.</li>
        </ul>
      </div>
    </div>
  );
};

/* ---------------- Courses Management ---------------- */

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courseModal, setCourseModal] = useState(false);
  const [lectureModal, setLectureModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const load = async () => {
    try {
      const { data } = await api.get('/courses');
      setCourses(data);
    } catch {
      toast.error('Failed to load courses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreateCourse = () => {
    setSelectedCourse(null);
    setCourseModal(true);
  };

  const handleSubmitCourse = async (form) => {
    try {
      if (selectedCourse) {
        await api.put(`/courses/${selectedCourse._id}`, form);
        toast.success('Course updated');
      } else {
        await api.post('/courses', form);
        toast.success('Course created');
      }
      setCourseModal(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save course');
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Delete course and its lectures?')) return;
    try {
      await api.delete(`/courses/${id}`);
      toast.success('Course deleted');
      load();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleAddLecture = (course) => {
    setSelectedCourse(course);
    setLectureModal(true);
  };

  const handleSubmitLecture = async (form) => {
    try {
      await api.post('/lectures', form);
      toast.success('Lecture scheduled');
      setLectureModal(false);
      setSelectedCourse(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to schedule');
    }
  };

  if (loading) return <div>Loading courses...</div>;

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-gray-800">
          Courses
        </h1>
        <Button
          icon={<FaPlus size={12} />}
          variant="primary"
          onClick={handleCreateCourse}
        >
          New Course
        </Button>
      </div>

      {courses.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center text-sm text-gray-500">
          No courses yet. Create your first course.
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <CourseCard
              key={c._id}
              course={c}
              onEdit={(course) => {
                setSelectedCourse(course);
                setCourseModal(true);
              }}
              onDelete={handleDeleteCourse}
              onAddLecture={handleAddLecture}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={courseModal}
        onClose={() => setCourseModal(false)}
        title={selectedCourse ? 'Edit Course' : 'New Course'}
      >
        <CourseForm
          course={selectedCourse}
          onSubmit={handleSubmitCourse}
          onCancel={() => setCourseModal(false)}
        />
      </Modal>

      <Modal
        isOpen={lectureModal}
        onClose={() => {
          setLectureModal(false);
          setSelectedCourse(null);
        }}
        title={`Add Lecture${selectedCourse ? ` – ${selectedCourse.name}` : ''}`}
      >
        <LectureForm
          selectedCourse={selectedCourse}
          onSubmit={handleSubmitLecture}
          onCancel={() => {
            setLectureModal(false);
            setSelectedCourse(null);
          }}
        />
      </Modal>
    </div>
  );
};

/* ---------------- Lectures Management ---------------- */

const LecturesPage = () => {
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [selectedLecture, setSelectedLecture] = useState(null);

  const load = async () => {
    try {
      const { data } = await api.get('/lectures');
      setLectures(data);
    } catch {
      toast.error('Failed to load lectures');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmitLecture = async (form) => {
    try {
      if (selectedLecture) {
        await api.put(`/lectures/${selectedLecture._id}`, form);
        toast.success('Lecture updated');
      } else {
        await api.post('/lectures', form);
        toast.success('Lecture scheduled');
      }
      setModal(false);
      setSelectedLecture(null);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save lecture');
    }
  };

  const handleDeleteLecture = async (id) => {
    if (!window.confirm('Delete this lecture?')) return;
    try {
      await api.delete(`/lectures/${id}`);
      toast.success('Lecture deleted');
      load();
    } catch {
      toast.error('Failed to delete');
    }
  };

  if (loading) return <div>Loading lectures...</div>;

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-gray-800">
          Lectures
        </h1>
        <Button
          icon={<FaPlus size={12} />}
          variant="primary"
          onClick={() => {
            setSelectedLecture(null);
            setModal(true);
          }}
        >
          New Lecture
        </Button>
      </div>

      <LectureList
        lectures={lectures}
        onEdit={(lec) => {
          setSelectedLecture(lec);
          setModal(true);
        }}
        onDelete={handleDeleteLecture}
      />

      <Modal
        isOpen={modal}
        onClose={() => {
          setModal(false);
          setSelectedLecture(null);
        }}
        title={selectedLecture ? 'Edit Lecture' : 'New Lecture'}
      >
        <LectureForm
          lecture={selectedLecture}
          onSubmit={handleSubmitLecture}
          onCancel={() => {
            setModal(false);
            setSelectedLecture(null);
          }}
        />
      </Modal>
    </div>
  );
};

/* ---------------- Instructors Management ---------------- */

const InstructorsPage = () => {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    expertise: ''
  });

  const load = async () => {
    try {
      const { data } = await api.get('/users/instructors');
      setInstructors(data);
    } catch {
      toast.error('Failed to load instructors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        expertise: form.expertise
          ? form.expertise.split(',').map((x) => x.trim()).filter(Boolean)
          : []
      };
      await api.post('/users/instructor', payload);
      toast.success('Instructor added');
      setModal(false);
      setForm({
        name: '',
        email: '',
        password: '',
        phone: '',
        expertise: ''
      });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add instructor');
    }
  };

  if (loading) return <div>Loading instructors...</div>;

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-gray-800">
          Instructors
        </h1>
        <Button
          icon={<FaPlus size={12} />}
          variant="primary"
          onClick={() => setModal(true)}
        >
          Add Instructor
        </Button>
      </div>

      {instructors.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center text-sm text-gray-500">
          No instructors yet.
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {instructors.map((ins) => (
            <div
              key={ins._id}
              className="bg-white rounded-xl shadow card-hover p-4 text-sm"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-semibold">
                  {ins.name?.[0]?.toUpperCase()}
                </div>
                <div>
                  <div className="font-semibold text-gray-800">
                    {ins.name}
                  </div>
                  <div className="text-xs text-gray-500">{ins.email}</div>
                </div>
              </div>
              {ins.phone && (
                <div className="text-xs text-gray-600 mb-1">
                  Phone: {ins.phone}
                </div>
              )}
              {ins.expertise?.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1">
                  {ins.expertise.map((ex) => (
                    <span
                      key={ex}
                      className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[10px]"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={modal}
        onClose={() => setModal(false)}
        title="Add Instructor"
      >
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
              Email *
            </label>
            <input
              type="email"
              className="input-field"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Password *
            </label>
            <input
              type="password"
              className="input-field"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Phone
            </label>
            <input
              className="input-field"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Expertise (comma separated)
            </label>
            <input
              className="input-field"
              name="expertise"
              value={form.expertise}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
            />
          </div>
          <div className="flex gap-2 pt-2">
            <Button type="submit" variant="primary" className="flex-1">
              Save
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModal(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
