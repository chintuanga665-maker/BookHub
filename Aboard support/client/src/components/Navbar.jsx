import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Plane, LogOut, Bell, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const { user, profile, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setOpen(false); };

  const isLanding = location.pathname === '/';
  const isActive = (path) => location.pathname === path;

  const navLinks = isAuthenticated
    ? [
        { to: '/dashboard', label: 'Home' },
        { to: '/find-people', label: 'Find People' },
        { to: '/connections', label: 'Connections' },
        { to: '/messages', label: 'Messages' },
        { to: '/im-new-here', label: "I'm New Here" },
        { to: '/help-requests', label: 'Help' },
        { to: '/experiences', label: 'Stories' },
        ...(isAdmin ? [{ to: '/admin', label: 'Admin' }] : []),
      ]
    : [
        { to: '/', label: 'Home' },
        { to: '/find-people', label: 'Explore' },
        { to: '/experiences', label: 'Stories' },
      ];

  const navBg = isLanding && !scrolled
    ? 'bg-transparent border-transparent'
    : 'bg-white/90 backdrop-blur-lg border-slate-200/80 shadow-sm';

  const linkColor = isLanding && !scrolled ? 'text-white/80 hover:text-white' : 'text-slate-600 hover:text-slate-900';
  const activeColor = isLanding && !scrolled ? 'text-white font-semibold' : 'text-primary-600 font-semibold';

  return (
    <nav className={`sticky top-0 z-50 border-b transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-violet-soft flex items-center justify-center shadow-md">
            <Plane size={17} className="text-white" />
          </div>
          <div className="hidden sm:block">
            <span className={`font-bold text-base leading-none ${isLanding && !scrolled ? 'text-white' : 'text-slate-900'}`}>
              AbroadSupport
            </span>
            <span className="block text-[10px] text-saffron font-medium">Go Abroad. Don't Go Alone.</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-3 py-2 rounded-lg text-sm transition-all ${
                isActive(l.to) ? activeColor : linkColor
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop right */}
        <div className="hidden lg:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/my-profile" className="flex items-center gap-2 group">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-violet-soft text-white flex items-center justify-center text-sm font-bold shadow">
                  {profile?.fullName?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <span className={`text-sm font-medium max-w-28 truncate group-hover:text-primary-600 transition ${isLanding && !scrolled ? 'text-white' : 'text-slate-700'}`}>
                  {profile?.fullName?.split(' ')[0] || 'Profile'}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                title="Log out"
                className={`p-2 rounded-lg transition hover:bg-red-50 hover:text-red-500 ${isLanding && !scrolled ? 'text-white/60 hover:text-red-400 hover:bg-white/10' : 'text-slate-400'}`}
              >
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={`text-sm font-medium transition ${isLanding && !scrolled ? 'text-white/80 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>
                Log in
              </Link>
              <Link
                to="/register"
                className="text-sm font-semibold bg-gradient-to-r from-primary-500 to-violet-soft text-white px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
              >
                Get Started →
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 rounded-lg transition ${isLanding && !scrolled ? 'text-white' : 'text-slate-700'}`}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`flex items-center px-3 py-2.5 rounded-xl text-sm transition ${
                  isActive(l.to)
                    ? 'bg-primary-50 text-primary-700 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-100">
              {isAuthenticated ? (
                <div className="space-y-1">
                  <Link to="/my-profile" onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-50">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-violet-soft text-white flex items-center justify-center text-sm font-bold">
                      {profile?.fullName?.charAt(0) || 'U'}
                    </div>
                    <span>{profile?.fullName || 'My Profile'}</span>
                  </Link>
                  <button onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition">
                    <LogOut size={15} /> Log out
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link to="/login" onClick={() => setOpen(false)}
                    className="block w-full text-center py-2.5 rounded-xl text-sm text-slate-700 border border-slate-200 hover:bg-slate-50 transition">
                    Log in
                  </Link>
                  <Link to="/register" onClick={() => setOpen(false)}
                    className="block w-full text-center py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-primary-500 to-violet-soft text-white shadow-md">
                    Get Started Free →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
