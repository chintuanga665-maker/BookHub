import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Heart } from 'lucide-react';

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 mt-auto">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid sm:grid-cols-3 gap-8 mb-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-violet-soft flex items-center justify-center">
              <Plane size={17} className="text-white" />
            </div>
            <span className="font-bold text-white text-base">AbroadSupport</span>
          </div>
          <p className="text-sm leading-relaxed">
            A trusted community helping Indians find support, friendship, and guidance when moving abroad.
          </p>
          <p className="mt-2 text-saffron font-medium text-sm">Go Abroad. Don't Go Alone. 🇮🇳</p>
        </div>

        {/* Platform */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Platform</h4>
          <div className="space-y-2">
            {[
              { to: '/find-people', label: 'Find People' },
              { to: '/help-requests', label: 'Help Requests' },
              { to: '/experiences', label: 'Community Stories' },
              { to: '/im-new-here', label: "I'm New Here" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="block text-sm hover:text-white transition">{l.label}</Link>
            ))}
          </div>
        </div>

        {/* Get Started */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Get Started</h4>
          <div className="space-y-2">
            {[
              { to: '/register', label: 'Create Free Account' },
              { to: '/login', label: 'Sign In' },
              { to: '/connections', label: 'My Connections' },
              { to: '/dashboard', label: 'Dashboard' },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="block text-sm hover:text-white transition">{l.label}</Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>© 2024 AbroadSupport. Built with <Heart size={11} className="inline text-red-400" /> for the Indian diaspora.</p>
        <p>Privacy-conscious · Community-driven · Free forever</p>
      </div>
    </div>
  </footer>
);

export default Footer;
