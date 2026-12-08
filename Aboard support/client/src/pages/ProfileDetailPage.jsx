import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  GraduationCap,
  Briefcase,
  Languages,
  HeartHandshake,
  UserPlus,
  MessageSquare,
  Phone,
  ShieldCheck,
  AlertTriangle,
  Lock,
  Check,
  Send,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import VerificationBadge from '../components/VerificationBadge';
import ReportModal from '../components/ReportModal';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const ProfileDetailPage = () => {
  const { id } = useParams();
  const { user: currentUser, isAuthenticated } = useAuth();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Connection state
  const [noteOpen, setNoteOpen] = useState(false);
  const [note, setNote] = useState('');
  const [connecting, setConnecting] = useState(false);

  // Phone sharing state
  const [requestingPhone, setRequestingPhone] = useState(false);
  const [phoneReqSuccess, setPhoneReqSuccess] = useState(false);

  // Report modal
  const [reportModalOpen, setReportModalOpen] = useState(false);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/profiles/${id}`);
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error loading profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const handleSendConnection = async () => {
    setConnecting(true);
    try {
      await api.post('/connections/request', {
        recipientId: id,
        note,
      });
      setNoteOpen(false);
      await fetchProfile();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not send connection request.');
    } finally {
      setConnecting(false);
    }
  };

  const handleRequestPhone = async () => {
    setRequestingPhone(true);
    try {
      await api.post('/connections/request-phone', { peerId: id });
      setPhoneReqSuccess(true);
      setTimeout(() => setPhoneReqSuccess(false), 3000);
      await fetchProfile();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to request contact details.');
    } finally {
      setRequestingPhone(false);
    }
  };

  if (loading) {
    return <div className="py-20 text-center text-xs text-slate-500">Loading member profile...</div>;
  }

  if (error || !data) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-4 text-center space-y-4">
        <p className="text-sm font-semibold text-rose-600">{error || 'Profile not found.'}</p>
        <Link
          to="/find-people"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600"
        >
          <ArrowLeft size={14} /> Back to Find People
        </Link>
      </div>
    );
  }

  const { profile, user: memberUser, isConnected, connectionStatus, phoneShared, isSelf } = data;
  const ind = profile.indianBackground || {};
  const dest = profile.destination || {};
  const edu = profile.education || {};
  const car = profile.career || {};

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Back button */}
      <Link
        to="/find-people"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition"
      >
        <ArrowLeft size={14} /> Back to Search
      </Link>

      {/* Main Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Header Banner */}
        <div className="h-32 bg-gradient-to-r from-brand-700 via-indigo-600 to-amber-600 relative p-6 flex items-end">
          <span className="absolute top-4 right-4 bg-black/30 backdrop-blur-xs text-white text-[11px] font-medium px-3 py-1 rounded-full">
            Member ID: {id.slice(-6)}
          </span>
        </div>

        <div className="p-6 sm:p-8 relative">
          {/* Avatar & Badges row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-6">
            <div className="flex items-end gap-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-slate-900 text-white font-black text-3xl flex items-center justify-center border-4 border-white shadow-md">
                {profile.fullName?.charAt(0) || 'U'}
              </div>
              <div className="mb-2">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-slate-900">{profile.fullName}</h1>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      memberUser.role === 'abroad_member'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {memberUser.role === 'abroad_member' ? 'Abroad Member' : 'Student Aspirant'}
                  </span>
                </div>
                <div className="mt-1.5">
                  <VerificationBadge verification={memberUser} size="sm" />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            {!isSelf && isAuthenticated && (
              <div className="flex flex-wrap items-center gap-2">
                {isConnected ? (
                  <>
                    <Link
                      to={`/messages/${id}`}
                      className="px-4 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5"
                    >
                      <MessageSquare size={14} />
                      Open In-App Chat
                    </Link>

                    {phoneShared ? (
                      <span className="px-3 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold rounded-xl flex items-center gap-1.5">
                        <Phone size={14} /> {profile.revealedPhone}
                      </span>
                    ) : (
                      <button
                        onClick={handleRequestPhone}
                        disabled={requestingPhone}
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition flex items-center gap-1.5"
                      >
                        <Phone size={14} />
                        {phoneReqSuccess ? 'Request Sent!' : 'Request Phone Number'}
                      </button>
                    )}
                  </>
                ) : connectionStatus === 'pending_sent' ? (
                  <span className="px-4 py-2.5 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold rounded-xl flex items-center gap-1.5">
                    <Check size={14} /> Connection Request Pending
                  </span>
                ) : connectionStatus === 'pending_received' ? (
                  <Link
                    to="/connections"
                    className="px-4 py-2.5 bg-amber-600 text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    Respond to Connection in Hub →
                  </Link>
                ) : !noteOpen ? (
                  <button
                    onClick={() => setNoteOpen(true)}
                    className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
                  >
                    <UserPlus size={14} />
                    Connect Privately
                  </button>
                ) : null}

                <button
                  onClick={() => setReportModalOpen(true)}
                  title="Report User"
                  className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                >
                  <AlertTriangle size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Note Input (If connecting) */}
          {noteOpen && (
            <div className="mb-6 p-4 rounded-2xl bg-brand-50 border border-brand-200 space-y-3">
              <p className="text-xs font-bold text-brand-900">
                Send a personalized introduction to {profile.fullName}
              </p>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                placeholder="Hi, I am also from Telangana planning to join TUM for MSc Computer Science..."
                className="w-full text-xs p-3 rounded-xl border border-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSendConnection}
                  disabled={connecting}
                  className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
                >
                  <Send size={12} />
                  {connecting ? 'Sending...' : 'Send Request'}
                </button>
                <button
                  type="button"
                  onClick={() => setNoteOpen(false)}
                  className="px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Bio */}
          {profile.bio && (
            <div className="mb-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                About
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                {profile.bio}
              </p>
            </div>
          )}

          {/* Grid of Background Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Indian Origin */}
            <div className="p-5 rounded-2xl border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <span className="text-base">🇮🇳</span> Indian Background
              </span>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400">State:</span>
                  <span className="font-semibold text-slate-900">{ind.state || 'India'}</span>
                </div>
                {ind.district && (
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">District:</span>
                    <span className="font-semibold text-slate-900">{ind.district}</span>
                  </div>
                )}
                {ind.city && (
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">City / Town:</span>
                    <span className="font-semibold text-slate-900">{ind.city}</span>
                  </div>
                )}
                <div className="flex justify-between pt-0.5">
                  <span className="text-slate-400">Languages:</span>
                  <span className="font-semibold text-slate-900">
                    {ind.languages?.join(', ') || 'English, Hindi'}
                  </span>
                </div>
              </div>
            </div>

            {/* Destination Abroad */}
            <div className="p-5 rounded-2xl border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <span className="text-base">🌍</span> Destination Abroad
              </span>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400">Country:</span>
                  <span className="font-semibold text-slate-900">{dest.country || 'Abroad'}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400">City:</span>
                  <span className="font-semibold text-slate-900">{dest.city || 'Abroad'}</span>
                </div>
                {profile.movedAbroadYear && (
                  <div className="flex justify-between pt-0.5">
                    <span className="text-slate-400">Moved Abroad:</span>
                    <span className="font-semibold text-slate-900">
                      Year {profile.movedAbroadYear}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Education */}
            <div className="p-5 rounded-2xl border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <GraduationCap size={18} className="text-brand-600" /> Education
              </span>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400">University:</span>
                  <span className="font-semibold text-slate-900 text-right">
                    {edu.university || 'Not specified'}
                  </span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400">Course / Major:</span>
                  <span className="font-semibold text-slate-900">{edu.course || 'Not specified'}</span>
                </div>
                {edu.graduationYear && (
                  <div className="flex justify-between pt-0.5">
                    <span className="text-slate-400">Year:</span>
                    <span className="font-semibold text-slate-900">{edu.graduationYear}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Career & Profession */}
            <div className="p-5 rounded-2xl border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
                <Briefcase size={18} className="text-amber-600" /> Career & Profession
              </span>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-400">Profession:</span>
                  <span className="font-semibold text-slate-900">
                    {car.profession || 'Student / Aspirant'}
                  </span>
                </div>
                {car.careerGoal && (
                  <div className="flex justify-between border-b border-slate-100 pb-1.5">
                    <span className="text-slate-400">Career Goal:</span>
                    <span className="font-semibold text-slate-900">{car.careerGoal}</span>
                  </div>
                )}
                {car.yearsOfExperience > 0 && (
                  <div className="flex justify-between pt-0.5">
                    <span className="text-slate-400">Experience:</span>
                    <span className="font-semibold text-slate-900">
                      {car.yearsOfExperience} Years
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Newcomer Support Offerings */}
          {profile.isWillingToHelpNewcomers && (
            <div className="mt-6 p-5 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                <HeartHandshake size={18} className="text-emerald-600" />
                <span>Voluntary Guidance Provided by {profile.fullName}:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(profile.helpCategories || []).map((cat) => (
                  <span
                    key={cat}
                    className="bg-white text-emerald-800 border border-emerald-200 text-xs px-3 py-1 rounded-full font-medium capitalize"
                  >
                    ✓ {cat.replace('_', ' ')}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-emerald-700 italic">
                * Guidance is peer-to-peer and voluntary. No commercial or accommodation brokerage provided.
              </p>
            </div>
          )}

          {/* Privacy Footnote */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Lock size={13} /> Strict Privacy: Residential addresses & contact details are protected.
            </span>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        targetUserId={id}
        targetUserName={profile.fullName}
      />
    </div>
  );
};

export default ProfileDetailPage;
