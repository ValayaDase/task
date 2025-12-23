// src/pages/Signup.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaEnvelope,
  FaGraduationCap,
  FaLock,
  FaPhone,
  FaUser
} from 'react-icons/fa';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    expertise: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const { confirmPassword, expertise, ...rest } = form;
      const payload = {
        ...rest,
        expertise: expertise
          ? expertise.split(',').map((s) => s.trim()).filter(Boolean)
          : []
      };

      await register(payload); // backend forces role = instructor
      navigate('/instructor');
    } catch {
      // toast handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        {/* Logo + heading */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-tr from-sky-500 to-cyan-400 text-slate-950 shadow-xl shadow-cyan-500/40 mb-3">
            <FaGraduationCap size={24} />
          </div>
          <h1 className="text-xl font-semibold text-slate-50">
            Join as Instructor
          </h1>
          <p className="text-[11px] text-slate-400">
            Create your instructor account to receive lecture schedules
          </p>
        </div>

        <div className="bg-slate-950/90 border border-slate-800 rounded-2xl shadow-2xl shadow-sky-500/20 p-8 text-xs">
          {error && (
            <div className="mb-3 rounded-xl border border-rose-500/60 bg-rose-500/10 text-rose-200 px-3 py-2">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block mb-1 font-semibold text-slate-200">
                Full Name
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  className="input-field pl-9"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Rahul Sharma"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 font-semibold text-slate-200">
                Email
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  className="input-field pl-9"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block mb-1 font-semibold text-slate-200">
                Phone (optional)
              </label>
              <div className="relative">
                <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  className="input-field pl-9"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            {/* Expertise */}
            <div>
              <label className="block mb-1 font-semibold text-slate-200">
                Expertise (comma separated)
              </label>
              <input
                className="input-field"
                name="expertise"
                value={form.expertise}
                onChange={handleChange}
                placeholder="React, Node.js, MongoDB"
              />
              <p className="mt-1 text-[10px] text-slate-500">
                This helps admin assign you to relevant courses.
              </p>
            </div>

            {/* Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block mb-1 font-semibold text-slate-200">
                  Password
                </label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="password"
                    className="input-field pl-9"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="Min 6 characters"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 font-semibold text-slate-200">
                  Confirm Password
                </label>
                <div className="relative">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="password"
                    className="input-field pl-9"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Repeat password"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-2"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Sign Up as Instructor'}
            </Button>
          </form>

          <div className="mt-5 text-center text-[11px] text-slate-400">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-sky-400 hover:text-sky-300 font-semibold"
            >
              Sign in
            </Link>
          </div>

          <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-[10px] text-slate-500">
            Note: Admin account is pre-created on the server
            (admin@lecture.com / admin123). Only instructors can sign up here.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
