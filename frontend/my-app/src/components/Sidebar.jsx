import { NavLink } from 'react-router-dom';
import {
  FaBook,
  FaCalendarAlt,
  FaChalkboardTeacher,
  FaHome,
  FaUsers
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const base =
  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors';

const Sidebar = () => {
  const { user } = useAuth();

  const adminLinks = [
    { to: '/admin', label: 'Overview', icon: FaHome },
    { to: '/admin/courses', label: 'Courses', icon: FaBook },
    { to: '/admin/lectures', label: 'Lectures', icon: FaCalendarAlt },
    { to: '/admin/instructors', label: 'Instructors', icon: FaUsers }
  ];

  const instructorLinks = [
    { to: '/instructor', label: 'Overview', icon: FaHome },
    { to: '/instructor/lectures', label: 'My Lectures', icon: FaChalkboardTeacher }
  ];

  const links = user?.role === 'admin' ? adminLinks : instructorLinks;

  return (
    <aside className="w-60 border-r border-slate-800/70 bg-slate-950/80 backdrop-blur-sm">
      <div className="p-3 space-y-1">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end
            className={({ isActive }) =>
              `${base} ${
                isActive
                  ? 'bg-sky-500/90 text-slate-950 shadow shadow-sky-500/40'
                  : 'text-slate-300 hover:bg-slate-900'
              }`
            }
          >
            <l.icon size={14} />
            <span>{l.label}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
