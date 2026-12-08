import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, GraduationCap, Briefcase, CheckCircle, MessageCircle, UserPlus } from 'lucide-react';

const MemberCard = ({ profile, connectionStatus, onConnect }) => {
  const isConnected = connectionStatus === 'accepted';
  const isPending = connectionStatus === 'pending_sent';

  const initials = profile.fullName
    ?.split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase() || '?';

  const gradients = [
    'from-blue-500 to-indigo-600',
    'from-violet-500 to-purple-700',
    'from-rose-500 to-pink-600',
    'from-amber-500 to-orange-600',
    'from-emerald-500 to-teal-600',
    'from-cyan-500 to-blue-600',
  ];
  const grad = gradients[(profile.fullName?.charCodeAt(0) || 0) % gradients.length];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden card-hover group">
      {/* Top accent bar */}
      <div className={`h-1.5 bg-gradient-to-r ${grad}`} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${grad} text-white flex items-center justify-center text-base font-bold shadow-md flex-shrink-0`}>
              {initials}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1 leading-tight">
                {profile.fullName}
                {profile.verificationStatus === 'verified' && (
                  <CheckCircle size={13} className="text-blue-500 flex-shrink-0" />
                )}
              </h3>
              <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-0.5 ${
                profile.role === 'student'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}>
                {profile.role === 'student' ? '🎓 Student' : '🌍 Abroad'}
              </span>
            </div>
          </div>
          {profile.matchScore !== undefined && (
            <div className="flex flex-col items-center bg-primary-50 border border-primary-200 px-2.5 py-1.5 rounded-xl">
              <span className="text-base font-extrabold text-primary-600 leading-none">{profile.matchScore}%</span>
              <span className="text-[9px] text-primary-400 font-medium">match</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-1.5 mb-4">
          {profile.destination?.country && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin size={11} className="text-primary-400 flex-shrink-0" />
              <span className="font-medium text-slate-700">
                {[profile.destination.city, profile.destination.country].filter(Boolean).join(', ')}
              </span>
            </div>
          )}
          {profile.education?.university && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <GraduationCap size={11} className="text-primary-400 flex-shrink-0" />
              <span className="truncate">{profile.education.university}</span>
            </div>
          )}
          {profile.careerGoal && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Briefcase size={11} className="text-primary-400 flex-shrink-0" />
              <span className="truncate">{profile.careerGoal}</span>
            </div>
          )}
        </div>

        {/* Languages */}
        {profile.background?.languages?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {profile.background.languages.slice(0, 4).map((lang) => (
              <span key={lang} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
                {lang}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Link
            to={`/profile/${profile.userId || profile._id}`}
            className="flex-1 text-center text-xs font-semibold border border-slate-200 text-slate-700 hover:border-primary-300 hover:text-primary-700 hover:bg-primary-50 py-2.5 rounded-xl transition-all"
          >
            View Profile
          </Link>
          {!isConnected && !isPending && onConnect && (
            <button
              onClick={() => onConnect(profile.userId || profile._id)}
              className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold bg-gradient-to-r ${grad} text-white py-2.5 rounded-xl transition-all hover:shadow-md hover:scale-105`}
            >
              <UserPlus size={12} /> Connect
            </button>
          )}
          {isPending && (
            <span className="flex-1 text-center text-xs font-semibold bg-amber-50 text-amber-600 border border-amber-200 py-2.5 rounded-xl">
              ⏳ Pending
            </span>
          )}
          {isConnected && (
            <Link
              to="/messages"
              className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-xl transition"
            >
              <MessageCircle size={12} /> Chat
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberCard;
