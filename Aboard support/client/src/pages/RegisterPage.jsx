import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Plane, ArrowRight, ArrowLeft } from 'lucide-react';

const ROLES = [
  {
    value: 'student',
    emoji: '🎓',
    label: 'Student / Aspirant',
    desc: 'I am planning to study or work abroad and need guidance',
    color: 'border-amber-400 bg-amber-50',
    badge: 'bg-amber-100 text-amber-800',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    value: 'abroad_member',
    emoji: '🌍',
    label: 'Abroad Member',
    desc: 'I am already living, studying, or working abroad',
    color: 'border-emerald-400 bg-emerald-50',
    badge: 'bg-emerald-100 text-emerald-800',
    gradient: 'from-emerald-400 to-teal-500',
  },
];

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [selectedRole, setSelectedRole] = useState(null);
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setError(''); setLoading(true);
    try {
      await register({ ...form, role });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 flex items-center justify-center px-4 py-12">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-soft/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Progress */}
        <div className="flex items-center gap-3 mb-6 px-2">
          <div className={`flex-1 h-1.5 rounded-full ${step >= 1 ? 'bg-primary-500' : 'bg-white/20'} transition-all`} />
          <div className={`flex-1 h-1.5 rounded-full ${step >= 2 ? 'bg-primary-500' : 'bg-white/20'} transition-all`} />
        </div>

        <div className="glass-card rounded-3xl p-8 shadow-2xl">
          {/* Brand */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-violet-soft shadow-xl mb-4">
              <Plane size={26} className="text-white" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              {step === 1 ? 'Who are you?' : 'Create your account'}
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              {step === 1 ? 'This helps us personalise your experience' : 'Almost there! Fill in your details.'}
            </p>
          </div>

          {/* Step 1 — Role selection */}
          {step === 1 && (
            <div className="space-y-3">
              {ROLES.map((r) => (
                <button
                  key={r.value}
                  onClick={() => { setRole(r.value); setSelectedRole(r); setStep(2); }}
                  className={`w-full text-left flex items-center gap-4 p-5 rounded-2xl border-2 transition-all hover:scale-[1.02] hover:shadow-md ${r.color}`}
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${r.gradient} flex items-center justify-center text-2xl shadow-md flex-shrink-0`}>
                    {r.emoji}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{r.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
                  </div>
                  <ArrowRight size={16} className="ml-auto text-slate-400 flex-shrink-0" />
                </button>
              ))}
              <p className="text-center text-xs text-slate-500 pt-4">
                Already a member?{' '}
                <Link to="/login" className="text-primary-600 font-semibold hover:underline">Sign in →</Link>
              </p>
            </div>
          )}

          {/* Step 2 — Details form */}
          {step === 2 && (
            <>
              {/* Role badge */}
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 mb-6">
                <span className="text-xl">{selectedRole?.emoji}</span>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Joining as</p>
                  <p className="text-sm font-bold text-slate-900">{selectedRole?.label}</p>
                </div>
                <button onClick={() => setStep(1)} className="ml-auto flex items-center gap-1 text-xs text-slate-400 hover:text-primary-600 transition">
                  <ArrowLeft size={12} /> Change
                </button>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl mb-4">{error}</div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { id: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Arjun Sharma', required: true },
                  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'arjun@example.com', required: true },
                  { id: 'password', label: 'Password', type: 'password', placeholder: 'At least 6 characters', required: true },
                ].map((field) => (
                  <div key={field.id}>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.id]}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition bg-white"
                      required={field.required}
                    />
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-violet-soft text-white font-bold py-3.5 rounded-xl text-sm hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100 mt-2"
                >
                  {loading ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account…</>
                  ) : (
                    <>Create My Account <ArrowRight size={15} /></>
                  )}
                </button>
              </form>

              <p className="text-center text-xs text-slate-400 mt-4 px-2">
                By signing up, you agree to use this platform respectfully and honestly 🙏
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
