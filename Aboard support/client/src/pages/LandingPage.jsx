import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Users, MessageCircle, HelpCircle, BookOpen, Star, ArrowRight, Shield, Zap } from 'lucide-react';
import flagDE from '../assets/flags/de.svg';
import flagCA from '../assets/flags/ca.svg';
import flagNL from '../assets/flags/nl.svg';
import flagGB from '../assets/flags/gb.svg';
import flagAU from '../assets/flags/au.svg';
import flagUS from '../assets/flags/us.svg';
import flagSG from '../assets/flags/sg.svg';
import flagJP from '../assets/flags/jp.svg';

const stats = [
  { value: '2,400+', label: 'Members Abroad', emoji: '🌍' },
  { value: '28', label: 'Countries', emoji: '✈️' },
  { value: '8,000+', label: 'Questions Answered', emoji: '💬' },
  { value: '5,600+', label: 'Connections Made', emoji: '🤝' },
];

const steps = [
  {
    emoji: '🔍',
    step: '01',
    title: 'Smart Matching',
    desc: 'Our algorithm matches you with Indians in your destination by state, language, university, and city — not just country.',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    emoji: '🤝',
    step: '02',
    title: 'Connect Privately',
    desc: 'Send a request with a message. Once accepted, unlock private chat. Phone numbers are hidden unless shared.',
    color: 'from-violet-500 to-purple-700',
  },
  {
    emoji: '🏠',
    step: '03',
    title: 'Get Settled Fast',
    desc: 'Ask about housing, banking, transit, SIM cards, groceries, jobs — from people who went through it themselves.',
    color: 'from-rose-500 to-pink-600',
  },
];

const features = [
  { icon: <MessageCircle size={20} />, title: 'Private Messaging', desc: 'Chat one-on-one after connecting. Your privacy is always protected.', color: 'bg-blue-100 text-blue-600' },
  { icon: <HelpCircle size={20} />, title: 'Help Requests', desc: 'Post specific questions. Get real answers from real locals.', color: 'bg-violet-100 text-violet-600' },
  { icon: <BookOpen size={20} />, title: 'Community Stories', desc: 'Read first-hand experiences about housing, visa, culture, and more.', color: 'bg-rose-100 text-rose-600' },
  { icon: <Plane size={20} />, title: "I'm New Here", desc: 'Just landed? Activate this to see volunteers near you.', color: 'bg-amber-100 text-amber-600' },
  { icon: <Shield size={20} />, title: 'Safe & Trusted', desc: 'Verified members, report system, and admin moderation built-in.', color: 'bg-emerald-100 text-emerald-600' },
  { icon: <Zap size={20} />, title: 'Free Forever', desc: 'No premium plans. No paywalls. Community-powered and free.', color: 'bg-cyan-100 text-cyan-600' },
];

const testimonials = [
  {
    name: 'Priya Nair',
    role: 'MSc Student, TU Munich',
    text: '"I landed in Munich knowing absolutely no one. Within 3 days of joining, a senior from Thrissur helped me find a WG and get my blocked account sorted. This app literally saved me."',
    flag: flagDE,
    country: 'Germany',
  },
  {
    name: 'Arjun Sharma',
    role: 'Software Engineer, Toronto',
    text: '"I was terrified about moving alone. AbroadSupport connected me with a guy from Hyderabad who works at the same company area. He picked me up from the airport on day 1!"',
    flag: flagCA,
    country: 'Canada',
  },
  {
    name: 'Sneha Reddy',
    role: 'PhD Researcher, Amsterdam',
    text: '"The help request section is golden. Posted a question about BSN registration and got 5 detailed replies within an hour. This is the community I wished existed when I moved."',
    flag: flagNL,
    country: 'Netherlands',
  },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">

      {/* ───── HERO ───── */}
      <section className="hero-gradient relative overflow-hidden">
        {/* Background floating orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-violet-soft/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-10 w-48 h-48 bg-saffron/10 rounded-full blur-2xl" />
        </div>

        {/* Floating flags */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          {[
            { src: flagDE, alt: 'Germany' },
            { src: flagCA, alt: 'Canada' },
            { src: flagGB, alt: 'UK' },
            { src: flagAU, alt: 'Australia' },
            { src: flagNL, alt: 'Netherlands' },
            { src: flagUS, alt: 'USA' },
            { src: flagSG, alt: 'Singapore' },
            { src: flagJP, alt: 'Japan' },
          ].map((flag, i) => (
            <img
              key={i}
              src={flag.src}
              alt={flag.alt}
              className="absolute w-8 h-6 rounded opacity-20 object-cover"
              style={{
                left: `${10 + i * 11}%`,
                top: `${20 + (i % 3) * 25}%`,
                animationDelay: `${i * 0.4}s`,
                animation: 'float 4s ease-in-out infinite',
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-32 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            🇮🇳 For Indians Moving Abroad
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6">
            Go Abroad.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-saffron via-yellow-400 to-saffron">
              Don't Go Alone.
            </span>
          </h1>

          <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Connect with Indians already living in your destination city — for housing tips,
            banking help, cultural guidance, and a friendly face when you land. 🤗
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/register"
              className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-saffron to-orange-500 hover:from-orange-500 hover:to-saffron text-white font-bold px-8 py-4 rounded-2xl text-base shadow-2xl hover:shadow-saffron/30 hover:scale-105 transition-all duration-300"
            >
              Join Free Today
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/find-people"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-2xl text-base backdrop-blur-sm transition-all"
            >
              <Users size={18} /> Browse Community
            </Link>
          </div>

          {/* Social proof strip */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-white/60 text-sm">
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-2">
                {['R', 'P', 'A', 'S'].map((l, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-violet-soft border-2 border-slate-800 flex items-center justify-center text-xs font-bold text-white">
                    {l}
                  </div>
                ))}
              </div>
              <span className="ml-1">2,400+ members</span>
            </div>
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map((s) => <Star key={s} size={13} fill="currentColor" className="text-yellow-400" />)}
              <span className="ml-1">Loved by the community</span>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 20C480 40 240 80 0 40L0 80Z" fill="#f8faff"/>
          </svg>
        </div>
      </section>

      {/* ───── STATS ───── */}
      <section className="py-14 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center bg-white border border-slate-200 rounded-2xl p-6 card-hover shadow-sm">
              <div className="text-3xl mb-2">{s.emoji}</div>
              <div className="text-3xl font-extrabold text-slate-900 mb-1">{s.value}</div>
              <div className="text-xs text-slate-500 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ───── HOW IT WORKS ───── */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">How It Works</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3">
              From stranger to supported<br />
              <span className="gradient-text">in 3 simple steps</span>
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">No complicated sign-ups. No premium plans. Just real connections.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="relative bg-white border border-slate-200 rounded-3xl p-7 card-hover overflow-hidden group">
                <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-br ${s.color} opacity-5 rounded-bl-full group-hover:opacity-10 transition`} />
                <div className="text-4xl mb-4">{s.emoji}</div>
                <div className="text-xs font-black text-slate-300 mb-2 tracking-widest">STEP {s.step}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                {i < 2 && (
                  <div className="hidden sm:block absolute top-1/2 -right-4 z-10">
                    <div className="w-8 h-8 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center">
                      <ArrowRight size={14} className="text-slate-400" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FEATURES ───── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-violet-600 uppercase tracking-widest bg-violet-50 px-3 py-1 rounded-full">Everything You Need</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4">
              Built for the complete<br />
              <span className="gradient-text">abroad journey</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4 p-5 rounded-2xl border border-slate-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all group">
                <div className={`w-11 h-11 rounded-2xl ${f.color} flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform`}>
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm mb-1">{f.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── TESTIMONIALS ───── */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full">Real Stories</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4">
              What our community says
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-slate-200 rounded-3xl p-6 card-hover shadow-sm">
                <img src={t.flag} alt={t.country} className="w-10 h-7 mb-4 rounded object-cover shadow-sm" />
                <p className="text-sm text-slate-600 leading-relaxed mb-5 italic">{t.text}</p>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CTA BANNER ───── */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-br from-primary-600 to-violet-soft rounded-3xl p-10 sm:p-14 text-white shadow-2xl glow-blue relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 right-10 text-6xl">✈️</div>
              <div className="absolute bottom-4 left-10 text-5xl">🇮🇳</div>
            </div>
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                Ready to find your<br />people abroad?
              </h2>
              <p className="text-white/80 mb-8 text-base">
                Join thousands of Indians who have found support, friendship, and guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-2xl text-sm hover:bg-slate-50 hover:scale-105 transition-all shadow-lg"
                >
                  Create Free Account <ArrowRight size={16} />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-2xl text-sm hover:border-white hover:bg-white/10 transition-all"
                >
                  Already a member? Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
