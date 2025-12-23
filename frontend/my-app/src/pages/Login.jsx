import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaGraduationCap, FaLock } from 'react-icons/fa';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      navigate(user.role === 'admin' ? '/admin' : '/instructor');
    } catch {
      // toast handled in context
    } finally {
      setLoading(false);
    }
  };

  const fillCredentials = (role) => {
    if (role === 'admin') {
      setForm({ email: 'admin@lecture.com', password: 'admin123' });
    } else {
      setForm({ email: 'rahul@lecture.com', password: 'instructor123' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-tr from-sky-500 to-cyan-400 text-slate-950 shadow-xl shadow-cyan-500/40 mb-3">
            <FaGraduationCap size={24} />
          </div>
          <h1 className="text-xl font-semibold text-slate-50">Lecture Scheduler</h1>
          <p className="text-xs text-slate-400">
            Sign in to manage courses and lectures
          </p>
        </div>

        <div className="bg-slate-950/90 border border-slate-800 rounded-2xl shadow-2xl shadow-sky-500/20 p-6 text-xs">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 font-semibold text-slate-200">
                Email
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  className="input-field pl-9"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 font-semibold text-slate-200">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  className="input-field pl-9"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-2"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-5 border-t border-slate-800 pt-4">
            <p className="text-[11px] text-slate-400 mb-2 font-semibold">
              Demo accounts
            </p>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => fillCredentials('admin')}
              >
                Admin
              </Button>
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => fillCredentials('instructor')}
              >
                Instructor
              </Button>
            </div>
            <div className="text-[10px] text-slate-500 bg-slate-900/80 rounded-xl px-3 py-2">
              <div>Admin: admin@lecture.com / admin123</div>
              <div>Instructor: rahul@lecture.com / instructor123</div>
            </div>
          </div>

          <div className="mt-5 text-center text-[11px] text-slate-400">
            New instructor?{' '}
            <Link
              to="/signup"
              className="text-sky-400 hover:text-sky-300 font-semibold"
            >
              Create account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
