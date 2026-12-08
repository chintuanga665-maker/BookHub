import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Users, Check, X, Clock, MessageCircle } from 'lucide-react';

const ConnectionsPage = () => {
  const [connections, setConnections] = useState([]);
  const [pending, setPending] = useState([]);
  const [tab, setTab] = useState('connections');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/connections');
      const accepted = res.data.filter((c) => c.status === 'accepted');
      const incoming = res.data.filter((c) => c.status === 'pending' && c.direction === 'received');
      setConnections(accepted);
      setPending(incoming);
    } catch {}
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const respond = async (id, action) => {
    try {
      await api.put(`/connections/${id}/respond`, { action });
      load();
    } catch {}
  };

  const getOther = (conn) => conn.requester || conn.recipient;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Connections</h1>
        <p className="text-gray-500 text-sm mt-1">Your network and pending requests</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit mb-6">
        <button
          onClick={() => setTab('connections')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            tab === 'connections' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Connections ({connections.length})
        </button>
        <button
          onClick={() => setTab('pending')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
            tab === 'pending' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Requests{' '}
          {pending.length > 0 && (
            <span className="ml-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">{pending.length}</span>
          )}
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />)}
        </div>
      ) : tab === 'connections' ? (
        connections.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Users size={32} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">No connections yet.</p>
            <Link to="/find-people" className="text-blue-600 text-sm hover:underline mt-2 block">Find People →</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {connections.map((conn) => {
              const other = getOther(conn);
              return (
                <div key={conn._id} className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3 hover:shadow-sm transition">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm">
                      {other?.profile?.fullName?.charAt(0) || '?'}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{other?.profile?.fullName || other?.email}</p>
                      <p className="text-xs text-gray-500">
                        {other?.profile?.destination?.city || other?.profile?.destination?.country || 'Abroad'}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/profile/${other?._id}`}
                      className="text-xs border border-gray-200 text-gray-600 hover:bg-gray-50 px-3 py-1.5 rounded-lg transition"
                    >
                      Profile
                    </Link>
                    <Link
                      to={`/messages?user=${other?._id}`}
                      className="text-xs bg-blue-600 text-white hover:bg-blue-700 px-3 py-1.5 rounded-lg transition flex items-center gap-1"
                    >
                      <MessageCircle size={12} /> Chat
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        pending.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Clock size={32} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">No pending requests.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {pending.map((conn) => {
              const other = conn.requester;
              return (
                <div key={conn._id} className="bg-white border border-gray-200 rounded-xl px-4 py-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm flex-shrink-0">
                      {other?.profile?.fullName?.charAt(0) || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900">{other?.profile?.fullName || other?.email}</p>
                      <p className="text-xs text-gray-500 mb-1">
                        {other?.profile?.destination?.city || 'Somewhere abroad'}
                      </p>
                      {conn.message && (
                        <p className="text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2 italic">"{conn.message}"</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => respond(conn._id, 'accept')}
                      className="flex-1 flex items-center justify-center gap-1 text-xs bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition font-medium"
                    >
                      <Check size={13} /> Accept
                    </button>
                    <button
                      onClick={() => respond(conn._id, 'decline')}
                      className="flex-1 flex items-center justify-center gap-1 text-xs border border-gray-200 text-gray-600 hover:bg-gray-50 py-2 rounded-lg transition"
                    >
                      <X size={13} /> Decline
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}
    </div>
  );
};

export default ConnectionsPage;
