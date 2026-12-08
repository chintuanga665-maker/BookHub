import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  User,
  MapPin,
  GraduationCap,
  Briefcase,
  HeartHandshake,
  ShieldCheck,
  Phone,
  Save,
  Check,
  AlertCircle,
  Lock,
} from 'lucide-react';
import api from '../utils/api';

const ALL_HELP_CATEGORIES = [
  { id: 'accommodation', label: 'Accommodation Guidance' },
  { id: 'university', label: 'University & Course Prep' },
  { id: 'transport', label: 'Public Transit & Commuting' },
  { id: 'sim', label: 'SIM Card & Mobile Setup' },
  { id: 'banking', label: 'Student Banking & Accounts' },
  { id: 'groceries', label: 'Indian Grocery & Food Spots' },
  { id: 'part_time', label: 'Part-Time Jobs Guidance' },
  { id: 'indian_community', label: 'Local Indian Community & Festivals' },
  { id: 'general_guidance', label: 'General Lifestyle & Settling In' },
];

const MyProfilePage = () => {
  const { user, profile, updateProfileData } = useAuth();

  const [activeTab, setActiveTab] = useState('background');
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Form state
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');

  // Indian background
  const [indianState, setIndianState] = useState('');
  const [indianDistrict, setIndianDistrict] = useState('');
  const [indianCity, setIndianCity] = useState('');
  const [indianTown, setIndianTown] = useState('');
  const [languagesInput, setLanguagesInput] = useState('');

  // Destination
  const [destCountry, setDestCountry] = useState('');
  const [destRegion, setDestRegion] = useState('');
  const [destCity, setDestCity] = useState('');
  const [movedAbroadYear, setMovedAbroadYear] = useState('');

  // Education
  const [university, setUniversity] = useState('');
  const [course, setCourse] = useState('');
  const [degree, setDegree] = useState('');
  const [gradYear, setGradYear] = useState('');

  // Career
  const [profession, setProfession] = useState('');
  const [industry, setIndustry] = useState('');
  const [careerGoal, setCareerGoal] = useState('');
  const [yearsExp, setYearsExp] = useState(0);

  // Help categories
  const [willingToHelp, setWillingToHelp] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Privacy preferences
  const [phoneSharingPolicy, setPhoneSharingPolicy] = useState('never');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [phoneCountryCode, setPhoneCountryCode] = useState('+91');
  const [showEmail, setShowEmail] = useState(false);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName || '');
      setBio(profile.bio || '');

      const ind = profile.indianBackground || {};
      setIndianState(ind.state || '');
      setIndianDistrict(ind.district || '');
      setIndianCity(ind.city || '');
      setIndianTown(ind.townVillage || '');
      setLanguagesInput((ind.languages || []).join(', '));

      const dest = profile.destination || {};
      setDestCountry(dest.country || '');
      setDestRegion(dest.stateRegion || '');
      setDestCity(dest.city || '');
      setMovedAbroadYear(profile.movedAbroadYear || '');

      const edu = profile.education || {};
      setUniversity(edu.university || '');
      setCourse(edu.course || '');
      setDegree(edu.degree || '');
      setGradYear(edu.graduationYear || '');

      const car = profile.career || {};
      setProfession(car.profession || '');
      setIndustry(car.industry || '');
      setCareerGoal(car.careerGoal || '');
      setYearsExp(car.yearsOfExperience || 0);

      setWillingToHelp(Boolean(profile.isWillingToHelpNewcomers));
      setSelectedCategories(profile.helpCategories || []);

      const prefs = profile.contactPreferences || {};
      setPhoneSharingPolicy(prefs.phoneSharingPolicy || 'never');
      setPhoneNumber(prefs.phoneNumber || '');
      setPhoneCountryCode(prefs.phoneCountryCode || '+91');
      setShowEmail(Boolean(prefs.showEmail));
    }
  }, [profile]);

  const handleCategoryToggle = (catId) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    const languagesArray = languagesInput
      .split(',')
      .map((l) => l.trim())
      .filter(Boolean);

    try {
      const payload = {
        fullName,
        bio,
        indianBackground: {
          state: indianState,
          district: indianDistrict,
          city: indianCity,
          townVillage: indianTown,
          languages: languagesArray,
        },
        destination: {
          country: destCountry,
          stateRegion: destRegion,
          city: destCity,
        },
        education: {
          university,
          course,
          degree,
          graduationYear: gradYear ? Number(gradYear) : undefined,
        },
        career: {
          profession,
          industry,
          careerGoal,
          yearsOfExperience: Number(yearsExp) || 0,
        },
        movedAbroadYear,
        isWillingToHelpNewcomers: willingToHelp,
        helpCategories: selectedCategories,
        contactPreferences: {
          phoneSharingPolicy,
          phoneNumber,
          phoneCountryCode,
          showEmail,
        },
      };

      const res = await api.put('/profiles/me', payload);
      updateProfileData(res.data.profile);
      setSuccessMsg('Profile updated successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error updating profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-black text-slate-900">My Profile & Privacy Settings</h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your Indian background, target destination, education credentials, and contact exposure controls.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          {saving ? (
            'Saving...'
          ) : (
            <>
              <Save size={15} /> Save Changes
            </>
          )}
        </button>
      </div>

      {successMsg && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <Check size={16} className="text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
          <AlertCircle size={16} className="text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Tabs navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        {[
          { id: 'background', label: '1. Indian Origin & Destination', icon: MapPin },
          { id: 'education', label: '2. Education & Career', icon: GraduationCap },
          { id: 'volunteering', label: '3. Newcomer Support', icon: HeartHandshake },
          { id: 'privacy', label: '4. Privacy & Phone Visibility', icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Form Content */}
      <form onSubmit={handleSave} className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
        {/* TAB 1: BACKGROUND & DESTINATION */}
        {activeTab === 'background' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Bio / Introduction
                </label>
                <input
                  type="text"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="e.g. TUM MSc student from Hyderabad, enthusiastic about distributed systems..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            {/* Indian Origin */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span className="text-base">🇮🇳</span> Indian Background (Used for compatibility matching)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Indian State
                  </label>
                  <input
                    type="text"
                    value={indianState}
                    onChange={(e) => setIndianState(e.target.value)}
                    placeholder="e.g. Telangana, Punjab, Karnataka, Gujarat"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    District
                  </label>
                  <input
                    type="text"
                    value={indianDistrict}
                    onChange={(e) => setIndianDistrict(e.target.value)}
                    placeholder="e.g. Hyderabad, Rangareddy, Amritsar"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    City / Town / Village
                  </label>
                  <input
                    type="text"
                    value={indianCity}
                    onChange={(e) => setIndianCity(e.target.value)}
                    placeholder="e.g. Hyderabad, Warangal, Jalandhar"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Languages Spoken (comma separated)
                  </label>
                  <input
                    type="text"
                    value={languagesInput}
                    onChange={(e) => setLanguagesInput(e.target.value)}
                    placeholder="e.g. Telugu, Hindi, English"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Destination */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <span className="text-base">🌍</span> Destination Abroad
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Destination Country
                  </label>
                  <input
                    type="text"
                    value={destCountry}
                    onChange={(e) => setDestCountry(e.target.value)}
                    placeholder="e.g. Germany, Canada, Ireland, UK"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Destination City
                  </label>
                  <input
                    type="text"
                    value={destCity}
                    onChange={(e) => setDestCity(e.target.value)}
                    placeholder="e.g. Munich, Berlin, Toronto, Dublin"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                {user?.role === 'abroad_member' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Year Moved Abroad
                    </label>
                    <input
                      type="text"
                      value={movedAbroadYear}
                      onChange={(e) => setMovedAbroadYear(e.target.value)}
                      placeholder="e.g. 2023"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EDUCATION & CAREER */}
        {activeTab === 'education' && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <GraduationCap size={16} className="text-brand-600" /> Education Background
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    University / College
                  </label>
                  <input
                    type="text"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    placeholder="e.g. Technical University of Munich (TUM)"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Course / Major
                  </label>
                  <input
                    type="text"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    placeholder="e.g. MSc Computer Science"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Degree Level
                  </label>
                  <select
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  >
                    <option value="">Select Degree</option>
                    <option value="Masters">Masters</option>
                    <option value="Bachelors">Bachelors</option>
                    <option value="Diploma">Diploma / Post-Graduate Diploma</option>
                    <option value="PhD">Doctorate / PhD</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Graduation Year
                  </label>
                  <input
                    type="number"
                    value={gradYear}
                    onChange={(e) => setGradYear(e.target.value)}
                    placeholder="e.g. 2024 or 2026"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Briefcase size={16} className="text-amber-600" /> Career & Profession
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Current Profession
                  </label>
                  <input
                    type="text"
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    placeholder="e.g. Software Engineer, Data Analyst, Student"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Industry
                  </label>
                  <input
                    type="text"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    placeholder="e.g. Information Technology, FinTech, Automotive"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Career Goal
                  </label>
                  <input
                    type="text"
                    value={careerGoal}
                    onChange={(e) => setCareerGoal(e.target.value)}
                    placeholder="e.g. Cloud Solutions Architect"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Years of Professional Experience
                  </label>
                  <input
                    type="number"
                    value={yearsExp}
                    onChange={(e) => setYearsExp(e.target.value)}
                    min={0}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: NEWCOMER VOLUNTEERING */}
        {activeTab === 'volunteering' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs leading-relaxed">
              <strong>Support Network Principle:</strong> By volunteering to guide newcomers, you are offering peer guidance on practical settling-in steps. You are never expected to provide financial aid or housing.
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
              <div>
                <p className="text-xs font-bold text-emerald-950">
                  I want to volunteer to help Indian newcomers in my city
                </p>
                <p className="text-[11px] text-emerald-700">
                  Your profile will appear in the "I'm New Here" local support directory.
                </p>
              </div>
              <input
                type="checkbox"
                checked={willingToHelp}
                onChange={(e) => setWillingToHelp(e.target.checked)}
                className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500 cursor-pointer"
              />
            </div>

            {willingToHelp && (
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Select the categories you are willing to give guidance on:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ALL_HELP_CATEGORIES.map((cat) => {
                    const isChecked = selectedCategories.includes(cat.id);
                    return (
                      <div
                        key={cat.id}
                        onClick={() => handleCategoryToggle(cat.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                          isChecked
                            ? 'bg-brand-50 border-brand-300 text-brand-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-xs font-medium">{cat.label}</span>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="w-4 h-4 text-brand-600 rounded"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: PRIVACY & PHONE CONTROLS */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <Lock size={14} /> Strict Privacy Principle
              </p>
              <p className="text-[11px] text-indigo-700 leading-relaxed">
                Your phone number is strictly private by default. A student cannot search, click, or cold-call you. Communication is conducted via in-app chat. You choose exactly when and with whom your number is shared.
              </p>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-700">
                Phone Number (Stored encrypted; never public)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={phoneCountryCode}
                  onChange={(e) => setPhoneCountryCode(e.target.value)}
                  placeholder="+49"
                  className="w-20 px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                <input
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="176 12345678 or 9876543210"
                  className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100">
              <label className="block text-xs font-semibold text-slate-700">
                Phone Sharing Policy
              </label>

              <div className="space-y-2">
                {[
                  {
                    value: 'never',
                    title: 'Never share my phone number (Recommended)',
                    desc: 'Chat remains strictly inside the app. No connected user will see your phone number.',
                  },
                  {
                    value: 'after_connection',
                    title: 'Share automatically after accepting a connection',
                    desc: 'Only revealed to users whose connection request you explicitly accept.',
                  },
                  {
                    value: 'on_request',
                    title: 'Allow connected users to request my number',
                    desc: 'Connected peers can send a number-exchange request; you must approve each request.',
                  },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`block p-3.5 rounded-2xl border cursor-pointer transition ${
                      phoneSharingPolicy === option.value
                        ? 'border-brand-600 bg-brand-50/60 ring-2 ring-brand-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="phoneSharingPolicy"
                        value={option.value}
                        checked={phoneSharingPolicy === option.value}
                        onChange={(e) => setPhoneSharingPolicy(e.target.value)}
                        className="mt-0.5 text-brand-600 focus:ring-brand-500"
                      />
                      <div>
                        <p className="text-xs font-bold text-slate-900">{option.title}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{option.desc}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Save button footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md transition disabled:opacity-50 flex items-center gap-1.5"
          >
            {saving ? 'Saving...' : 'Save Profile Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MyProfilePage;
