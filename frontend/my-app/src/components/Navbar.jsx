import { FaBolt, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="h-16 border-b border-slate-800/70 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-900/90 backdrop-blur">
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-sky-500 to-cyan-400 flex items-center justify-center text-slate-950 shadow-lg shadow-cyan-500/40">
            <FaBolt size={16} />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide text-slate-50">
              Lecture Scheduler
            </div>
            <div className="text-[11px] text-slate-400">
              {user?.role === 'admin' ? 'Admin Control Center' : 'Instructor Console'}
            </div>
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-900/70 border border-slate-700/80">
              <FaUserCircle className="text-sky-400" size={18} />
              <div className="text-[11px] leading-tight">
                <div className="font-semibold text-slate-100">
                  {user.name}
                </div>
                <div className="text-slate-400 capitalize">{user.role}</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-rose-500/90 text-slate-50 hover:bg-rose-400 shadow shadow-rose-500/40"
            >
              <FaSignOutAlt size={12} />
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
