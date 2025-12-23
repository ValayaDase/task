import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import {
  FaBook,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock
} from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { formatDate, getStatusColor, isPastDate } from '../utils/helpers';

/* ---------------- Root Instructor Layout ---------------- */

const InstructorDashboard = () => {
  return (
    <div className="app-container">
      <Navbar />
      <div className="dashboard-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<InstructorHome />} />
            <Route path="/lectures" element={<MyLecturesPage />} />
            <Route path="*" element={<Navigate to="/instructor" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default InstructorDashboard;

/* ---------------- Instructor Home ---------------- */

const InstructorHome = () => {
  const [stats, setStats] = useState({
    total: 0,
    upcoming: 0,
    completed: 0,
    today: 0
  });
  const [upcomingList, setUpcomingList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/lectures/my-lectures');
        const todayDate = new Date().toDateString();

        const upcoming = data.filter(
          (l) => !isPastDate(l.date) && l.status === 'scheduled'
        );
        const completed = data.filter(
          (l) => isPastDate(l.date) || l.status === 'completed'
        );
        const today = data.filter(
          (l) => new Date(l.date).toDateString() === todayDate
        );

        setStats({
          total: data.length,
          upcoming: upcoming.length,
          completed: completed.length,
          today: today.length
        });
        setUpcomingList(
          upcoming.sort((a, b) => new Date(a.date) - new Date(b.date)).slice(0, 5)
        );
      } catch {
        toast.error('Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div>Loading...</div>;

  const cards = [
    { title: 'Total Lectures', value: stats.total, color: 'bg-sky-500', icon: FaBook },
    {
      title: 'Upcoming',
      value: stats.upcoming,
      color: 'bg-emerald-500',
      icon: FaCalendarAlt
    },
    {
      title: 'Today',
      value: stats.today,
      color: 'bg-orange-500',
      icon: FaClock
    },
    {
      title: 'Completed',
      value: stats.completed,
      color: 'bg-purple-500',
      icon: FaCheckCircle
    }
  ];

  return (
    <div className="animate-fadeIn">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">
        Instructor Dashboard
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
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold text-gray-800">
            Upcoming Lectures
          </div>
          <a
            href="/instructor/lectures"
            className="text-xs text-sky-600 hover:underline"
          >
            View all
          </a>
        </div>

        {upcomingList.length === 0 ? (
          <div className="text-xs text-gray-500">
            No upcoming lectures.
          </div>
        ) : (
          <div className="space-y-2">
            {upcomingList.map((lec) => (
              <div
                key={lec._id}
                className="border rounded-lg px-3 py-2 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-semibold text-gray-800">
                    {lec.course?.name}
                  </div>
                  <div className="text-gray-500">{lec.batchName}</div>
                </div>
                <div className="text-right">
                  <div className="text-gray-600">{formatDate(lec.date)}</div>
                  <div className="text-gray-500">
                    {lec.startTime} - {lec.endTime}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- My Lectures Page ---------------- */

const MyLecturesPage = () => {
  const [lectures, setLectures] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/lectures/my-lectures');
        setLectures(data);
        setFiltered(sortLectures(data));
      } catch {
        toast.error('Failed to load lectures');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    applyFilter();
  }, [filter, lectures]);

  const sortLectures = (arr) =>
    [...arr].sort((a, b) => new Date(a.date) - new Date(b.date));

  const applyFilter = () => {
    const todayStr = new Date().toDateString();
    let list = lectures;

    if (filter === 'today') {
      list = lectures.filter(
        (l) => new Date(l.date).toDateString() === todayStr
      );
    } else if (filter === 'upcoming') {
      list = lectures.filter(
        (l) => !isPastDate(l.date) && l.status === 'scheduled'
      );
    } else if (filter === 'past') {
      list = lectures.filter(
        (l) => isPastDate(l.date) || l.status === 'completed'
      );
    }

    setFiltered(sortLectures(list));
  };

  if (loading) return <div>Loading lectures...</div>;

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'today', label: 'Today' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'past', label: 'Past' }
  ];

  return (
    <div className="animate-fadeIn">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">
        My Lectures
      </h1>

      <div className="flex gap-2 mb-4 flex-wrap text-xs">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1 rounded-full border ${
              filter === f.id
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white text-gray-700 border-gray-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-8 text-center text-sm text-gray-500">
          No lectures for this filter.
        </div>
      ) : (
        <div className="space-y-3 text-sm">
          {filtered.map((lec) => (
            <div
              key={lec._id}
              className="bg-white rounded-xl shadow p-4 flex flex-col gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold text-gray-800">
                    {lec.course?.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    {lec.batchName}
                  </div>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-[10px] font-semibold ${getStatusColor(
                    lec.status
                  )}`}
                >
                  {lec.status}
                </span>
              </div>
              {lec.course?.description && (
                <div className="text-xs text-gray-600 line-clamp-2">
                  {lec.course.description}
                </div>
              )}
              <div className="flex flex-wrap gap-4 text-xs text-gray-600">
                <div>
                  <span className="font-semibold">Date:</span>{' '}
                  <span
                    className={
                      isPastDate(lec.date) ? 'text-gray-400' : undefined
                    }
                  >
                    {formatDate(lec.date)}
                  </span>
                </div>
                <div>
                  <span className="font-semibold">Time:</span>{' '}
                  {lec.startTime} - {lec.endTime}
                </div>
                {lec.course?.level && (
                  <div>
                    <span className="font-semibold">Level:</span>{' '}
                    {lec.course.level}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
