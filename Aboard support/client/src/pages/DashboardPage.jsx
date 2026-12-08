import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Users, MessageCircle, HelpCircle, BookOpen, ArrowRight, Plane, Sparkles, TrendingUp } from 'lucide-react';

const DashboardPage = () => {
  const { user, profile } = useAuth();
  const [stats, setStats] = useState({ connections: 0 });
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [connRes, recRes] = await Promise.all([
          api.get('/connections'),
          api.get('/profiles/recommendations'),
        ]);
        const accepted = connRes.data.filter((c) => c.status === 'accepted').length;
        setStats({ connections: accepted });
        setRecommendations(recRes.data.slice(0, 3));
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  const firstName = profile?.fullName?.split(' ')[0] || user?.email?.split('@')[0] || 'there';

  const quickLinks = [
    { to: '/find-people', icon: <Users size={20} />, label: 'Find People', desc: 'Discover your matches', gradient: 'from-blue-500 to-indigo-600' },
    { to: '/messages', icon: <MessageCircle size={20} />, label: 'Messages', desc: 'Chat with connections', gradient: 'from-emerald-500 to-teal-600' },
    { to: '/help-requests', icon: <HelpCircle size={20} />, label: 'Help', desc: 'Ask the community', gradient: 'from-amber-500 to-orange-600' },
    { to: '/experiences', icon: <BookOpen size={20} />, label: 'Stories', desc: 'Real experiences', gradient: 'from-rose-500 to-pink-600' },
    { to: '/im-new-here', icon: <Plane size={20} />, label: "I'm New Here", desc: 'Just landed? Start here', gradient: 'from-violet-500 to-purple-700' },
    { to: '/connections', icon: <Users size={20} />, label: 'My Network', desc: 'View all connections', gradient: 'from-cyan-500 to-blue-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Greeting */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Hi, {firstName}! 👋
            </h1>
            <p className="text-slate-500 mt-1 text-sm">
              {profile?.destination?.country
                ? `📍 Heading to ${[profile.destination.city, profile.destination.country].filter(Boolean).join(', ')}`
                : 'Complete your profile to unlock personalised matches'}
            </p>
          </div>
          <Link
            to="/my-profile"
            className="hidden sm:flex items-center gap-2.5"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-400 to-violet-soft text-white flex items-center justify-center text-base font-black shadow-md">
              {profile?.fullName?.charAt(0)?.toUpperCase() || 'U'}
            </div>
          </Link>
        </div>
      </div>

      {/* Profile nudge */}
      {!profile?.destination?.country && (
        <Link
          to="/my-profile"
          className="flex items-center justify-between bg-gradient-to-r from-primary-50 to-violet-50 border border-primary-200 rounded-2xl px-5 py-4 mb-8 hover:shadow-md transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
              <Sparkles size={18} className="text-primary-600" />
            </div>
            <div>
              <p className="text-sm font-bold text-primary-900">Complete your profile</p>
              <p className="text-xs text-primary-600">Add destination & background to unlock AI-powered matching</p>
            </div>
          </div>
          <ArrowRight size={18} className="text-primary-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
        </Link>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Connections', value: stats.connections, icon: '🤝', to: '/connections' },
          { label: 'New Matches', value: recommendations.length, icon: '✨', to: '/find-people' },
          { label: 'Help Posts', value: '—', icon: '💬', to: '/help-requests' },
          { label: 'Stories Read', value: '—', icon: '📖', to: '/experiences' },
        ].map((s) => (
          <Link
            key={s.label}
            to={s.to}
            className="bg-white border border-slate-200 rounded-2xl p-5 text-center card-hover shadow-sm"
          >
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="text-2xl font-extrabold text-slate-900">{s.value}</div>
            <div className="text-xs text-slate-500 font-medium mt-1">{s.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick Access Grid */}
      <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Quick Access</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
        {quickLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="flex flex-col items-center text-center bg-white border border-slate-200 rounded-2xl px-3 py-5 card-hover shadow-sm group"
          >
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${l.gradient} flex items-center justify-center text-white mb-3 shadow-md group-hover:scale-110 transition-transform`}>
              {l.icon}
            </div>
            <p className="text-xs font-bold text-slate-900 leading-tight">{l.label}</p>
            <p className="text-[10px] text-slate-400 mt-0.5 hidden sm:block">{l.desc}</p>
          </Link>
        ))}
      </div>

      {/* Recommended people */}
      {!loading && recommendations.length > 0 && (
        <>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-primary-600" />
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Top Matches For You</h2>
            </div>
            <Link to="/find-people" className="text-xs text-primary-600 font-semibold hover:underline flex items-center gap-1">
              See all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {recommendations.map((p) => (
              <Link
                key={p._id}
                to={`/profile/${p.userId}`}
                className="bg-white border border-slate-200 rounded-2xl p-5 card-hover group overflow-hidden"
              >
                <div className={`h-1 -mx-5 -mt-5 mb-4 bg-gradient-to-r from-primary-400 to-violet-soft`} />
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-400 to-violet-soft text-white font-black text-base flex items-center justify-center shadow-md">
                    {p.fullName?.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">{p.fullName}</p>
                    <p className="text-xs text-slate-400">{p.destination?.city || p.destination?.country || 'Abroad'}</p>
                  </div>
                </div>
                {p.matchScore && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full border border-primary-200">
                      ✨ {p.matchScore}% match
                    </span>
                    <span className="text-xs text-slate-400 group-hover:text-primary-600 transition">View →</span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;
