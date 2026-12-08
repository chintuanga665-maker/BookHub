import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { PlaneTakeoff, MapPin, Phone } from 'lucide-react';

const ImNewHerePage = () => {
  const [helpers, setHelpers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get('/profiles/new-here-helpers');
        setHelpers(res.data || []);
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-2xl mb-4">
          <PlaneTakeoff size={26} className="text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">I'm New Here</h1>
        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
          Just landed? These community members have volunteered to help newcomers settle in.
        </p>
      </div>

      {/* Activate Banner */}
      {!activated && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl px-5 py-4 flex items-center justify-between gap-4 mb-8">
          <div>
            <p className="font-semibold text-blue-800 text-sm">Are you an abroad member?</p>
            <p className="text-xs text-blue-600 mt-0.5">Mark yourself as available to help newcomers</p>
          </div>
          <button
            onClick={() => setActivated(true)}
            className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-medium transition whitespace-nowrap"
          >
            Help Newcomers
          </button>
        </div>
      )}

      {activated && (
        <div className="bg-green-50 border border-green-200 rounded-2xl px-5 py-4 mb-8">
          <p className="font-semibold text-green-800 text-sm">✓ You're now marked as available to help!</p>
          <p className="text-xs text-green-600 mt-0.5">Newcomers in your city can now find you.</p>
        </div>
      )}

      {/* Helper cards */}
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Available Helpers</h2>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />)}
        </div>
      ) : helpers.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <PlaneTakeoff size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No helpers found in your destination yet.</p>
          <Link to="/find-people" className="text-blue-600 text-sm hover:underline mt-2 block">
            Search all members →
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {helpers.map((h) => (
            <div key={h._id} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-base">
                  {h.fullName?.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{h.fullName}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin size={11} /> {[h.destination?.city, h.destination?.country].filter(Boolean).join(', ')}
                  </p>
                </div>
              </div>
              {h.background?.languages?.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {h.background.languages.slice(0, 3).map((l) => (
                    <span key={l} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{l}</span>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <Link
                  to={`/profile/${h.userId}`}
                  className="flex-1 text-center text-xs border border-gray-200 text-gray-700 hover:bg-gray-50 py-2 rounded-lg transition"
                >
                  View Profile
                </Link>
                <Link
                  to={`/messages?user=${h.userId}`}
                  className="flex-1 text-center text-xs bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition font-medium"
                >
                  Message
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImNewHerePage;
