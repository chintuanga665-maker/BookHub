import React, { useEffect, useState, useCallback } from 'react';
import api from '../utils/api';
import MemberCard from '../components/MemberCard';
import { Search, SlidersHorizontal, X } from 'lucide-react';

const TABS = ['People Like You', 'All Members'];

const FindPeoplePage = () => {
  const [tab, setTab] = useState(0);
  const [results, setResults] = useState([]);
  const [connections, setConnections] = useState({});
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ country: '', language: '' });
  const [showFilters, setShowFilters] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [profilesRes, connRes] = await Promise.all([
        tab === 0
          ? api.get('/profiles/recommendations')
          : api.get('/profiles', { params: { search, ...filters } }),
        api.get('/connections'),
      ]);
      setResults(profilesRes.data || []);
      const map = {};
      connRes.data.forEach((c) => {
        const otherId = c.requester?._id === c.recipient?._id ? c.requester?._id : (c.requester?._id || c.recipient?._id);
        map[otherId] = c.status;
      });
      setConnections(map);
    } catch {
    } finally {
      setLoading(false);
    }
  }, [tab, search, filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleConnect = async (userId) => {
    try {
      await api.post('/connections/request', { recipientId: userId, message: 'Hi! I found your profile and would love to connect.' });
      setConnections((prev) => ({ ...prev, [userId]: 'pending_sent' }));
    } catch {}
  };

  const filtered = results.filter((p) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      p.fullName?.toLowerCase().includes(q) ||
      p.destination?.city?.toLowerCase().includes(q) ||
      p.destination?.country?.toLowerCase().includes(q) ||
      p.education?.university?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Find People</h1>
        <p className="text-gray-500 text-sm mt-1">Connect with Indians living in your destination</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit mb-6">
        {TABS.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              tab === i ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Search + Filter */}
      {tab === 1 && (
        <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, city, university…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <X size={14} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 border rounded-xl text-sm transition ${
              showFilters ? 'border-blue-500 text-blue-600 bg-blue-50' : 'border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <SlidersHorizontal size={14} />
            Filter
          </button>
        </div>
      )}

      {/* Filter Panel */}
      {tab === 1 && showFilters && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6 flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label className="text-xs font-medium text-gray-600 block mb-1">Country</label>
            <input
              value={filters.country}
              onChange={(e) => setFilters({ ...filters, country: e.target.value })}
              placeholder="e.g. Germany"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex-1">
            <label className="text-xs font-medium text-gray-600 block mb-1">Language</label>
            <input
              value={filters.language}
              onChange={(e) => setFilters({ ...filters, language: e.target.value })}
              placeholder="e.g. Telugu"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={() => setFilters({ country: '', language: '' })}
            className="self-end text-xs text-gray-500 hover:text-red-500 transition"
          >
            Clear
          </button>
        </div>
      )}

      {/* Results */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-gray-100 rounded-xl h-48 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Search size={32} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No profiles found. Try different search terms.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <MemberCard
              key={p._id}
              profile={p}
              connectionStatus={connections[p.userId]}
              onConnect={handleConnect}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FindPeoplePage;
