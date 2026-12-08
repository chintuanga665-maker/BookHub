import React, { useState, useEffect } from 'react';
import {
  Shield,
  Users,
  AlertTriangle,
  GraduationCap,
  Globe,
  CheckCircle,
  XCircle,
  Ban,
  Search,
  Filter,
  Check,
  RefreshCw,
} from 'lucide-react';
import api from '../utils/api';
import VerificationBadge from '../components/VerificationBadge';

const AdminDashboardPage = () => {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'users' | 'reports' | 'catalogs'
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // User search/filter
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('');

  // Catalog item form
  const [catalogType, setCatalogType] = useState('country');
  const [catalogName, setCatalogName] = useState('');
  const [catalogParent, setCatalogParent] = useState('');
  const [catalogMessage, setCatalogMessage] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, reportsRes] = await Promise.all([
        api.get('/admin/stats').catch(() => ({ data: {} })),
        api.get('/admin/users').catch(() => ({ data: [] })),
        api.get('/admin/reports').catch(() => ({ data: [] })),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setReports(reportsRes.data);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (userId, newStatus) => {
    try {
      await api.put(`/admin/users/${userId}/status`, { status: newStatus });
      await loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating user status.');
    }
  };

  const handleToggleVerification = async (userId, type, currentValue) => {
    try {
      await api.put(`/admin/users/${userId}/verify`, {
        type,
        value: !currentValue,
      });
      await loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating verification badge.');
    }
  };

  const handleResolveReport = async (reportId, action) => {
    try {
      await api.put(`/admin/reports/${reportId}`, {
        status: action === 'dismiss' ? 'dismissed' : 'action_taken',
        action,
        adminNotes: `Action taken by admin: ${action}`,
      });
      await loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error resolving report.');
    }
  };

  const handleAddCatalog = async (e) => {
    e.preventDefault();
    if (!catalogName.trim()) return;

    try {
      await api.post('/admin/catalogs', {
        type: catalogType,
        name: catalogName,
        parent: catalogParent,
      });
      setCatalogMessage('Catalog entry added successfully!');
      setCatalogName('');
      setCatalogParent('');
      setTimeout(() => setCatalogMessage(''), 3000);
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding catalog entry.');
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesEmail = !userSearch || u.user?.email?.toLowerCase().includes(userSearch.toLowerCase());
    const matchesName = !userSearch || u.profile?.fullName?.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole = !userRoleFilter || u.user?.role === userRoleFilter;
    return (matchesEmail || matchesName) && matchesRole;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <Shield size={24} className="text-rose-600" />
            <h1 className="text-2xl font-black text-slate-900">Platform Admin & Moderation Portal</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Superuser dashboard to verify member badges, review safety reports, and manage user privileges.
          </p>
        </div>

        <button
          onClick={loadData}
          className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition self-start sm:self-auto"
        >
          <RefreshCw size={14} /> Refresh Data
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        {[
          { id: 'overview', label: 'Platform Stats' },
          { id: 'users', label: `Manage Users (${users.length})` },
          { id: 'reports', label: `Reports Queue (${reports.length})` },
          { id: 'catalogs', label: 'Catalogs & Master Data' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW STATS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Total Users</span>
              <p className="text-2xl font-black text-slate-900 mt-1">{stats?.totalUsers || 0}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Student Aspirants</span>
              <p className="text-2xl font-black text-blue-600 mt-1">{stats?.totalStudents || 0}</p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Abroad Members</span>
              <p className="text-2xl font-black text-amber-600 mt-1">
                {stats?.totalAbroadMembers || 0}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Accepted Connections</span>
              <p className="text-2xl font-black text-emerald-600 mt-1">
                {stats?.totalConnections || 0}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Help Requests</span>
              <p className="text-2xl font-black text-brand-600 mt-1">
                {stats?.totalHelpRequests || 0}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Experience Stories</span>
              <p className="text-2xl font-black text-purple-600 mt-1">
                {stats?.totalExperiences || 0}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-xs font-semibold text-slate-500">Pending Safety Reports</span>
              <p className="text-2xl font-black text-rose-600 mt-1">{stats?.pendingReports || 0}</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MANAGE USERS & VERIFICATION */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search size={14} className="absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search user by name or email..."
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <select
              value={userRoleFilter}
              onChange={(e) => setUserRoleFilter(e.target.value)}
              className="w-full sm:w-44 px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              <option value="">All Roles</option>
              <option value="student">Student</option>
              <option value="abroad_member">Abroad Member</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-4">User / Profile</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Verification Badges</th>
                    <th className="p-4 text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((item) => {
                    const u = item.user;
                    const p = item.profile || {};
                    return (
                      <tr key={u._id} className="hover:bg-slate-50/80 transition">
                        <td className="p-4">
                          <p className="font-bold text-slate-900">{p.fullName || 'Member'}</p>
                          <p className="text-[11px] text-slate-500">{u.email}</p>
                        </td>

                        <td className="p-4">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              u.role === 'admin'
                                ? 'bg-purple-100 text-purple-800'
                                : u.role === 'abroad_member'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {u.role.replace('_', ' ')}
                          </span>
                        </td>

                        <td className="p-4">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              u.status === 'active'
                                ? 'bg-emerald-100 text-emerald-800'
                                : u.status === 'suspended'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>

                        <td className="p-4">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              onClick={() =>
                                handleToggleVerification(u._id, 'university', u.isUniversityVerified)
                              }
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition border ${
                                u.isUniversityVerified
                                  ? 'bg-blue-100 text-blue-800 border-blue-200'
                                  : 'bg-slate-100 text-slate-400 border-slate-200'
                              }`}
                              title="Toggle University Verified"
                            >
                              🎓 Univ
                            </button>
                            <button
                              onClick={() =>
                                handleToggleVerification(u._id, 'identity', u.isIdentityVerified)
                              }
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition border ${
                                u.isIdentityVerified
                                  ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                                  : 'bg-slate-100 text-slate-400 border-slate-200'
                              }`}
                              title="Toggle Identity Verified"
                            >
                              🛡️ Identity
                            </button>
                            <button
                              onClick={() =>
                                handleToggleVerification(u._id, 'phone', u.isPhoneVerified)
                              }
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition border ${
                                u.isPhoneVerified
                                  ? 'bg-purple-100 text-purple-800 border-purple-200'
                                  : 'bg-slate-100 text-slate-400 border-slate-200'
                              }`}
                              title="Toggle Phone Verified"
                            >
                              📱 Phone
                            </button>
                          </div>
                        </td>

                        <td className="p-4 text-right space-x-1.5">
                          {u.status !== 'active' && (
                            <button
                              onClick={() => handleStatusChange(u._id, 'active')}
                              className="px-2.5 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg font-bold text-[11px] border border-emerald-200"
                            >
                              Reactivate
                            </button>
                          )}
                          {u.status !== 'suspended' && (
                            <button
                              onClick={() => handleStatusChange(u._id, 'suspended')}
                              className="px-2.5 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-lg font-bold text-[11px] border border-amber-200"
                            >
                              Suspend
                            </button>
                          )}
                          {u.status !== 'banned' && (
                            <button
                              onClick={() => handleStatusChange(u._id, 'banned')}
                              className="px-2.5 py-1 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg font-bold text-[11px] border border-rose-200"
                            >
                              Ban
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: REPORTS QUEUE */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          {reports.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-3xl border border-slate-200 p-8 space-y-2">
              <Shield size={32} className="text-emerald-500 mx-auto" />
              <h4 className="font-bold text-slate-800 text-sm">No safety reports in queue</h4>
              <p className="text-xs text-slate-500">The community is safe and respectful!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reports.map((r) => (
                <div
                  key={r._id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-0.5 rounded-full capitalize">
                      Reason: {r.reason?.replace('_', ' ')}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        r.status === 'pending'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700">
                    <strong>Reported User:</strong> {r.targetUserId?.email} (Status: {r.targetUserId?.status})
                  </p>
                  <p className="text-xs text-slate-700">
                    <strong>Reporter:</strong> {r.reporterId?.email}
                  </p>
                  {r.details && (
                    <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl italic">
                      "{r.details}"
                    </p>
                  )}

                  {r.status === 'pending' && (
                    <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                      <button
                        onClick={() => handleResolveReport(r._id, 'dismiss')}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs"
                      >
                        Dismiss Report
                      </button>
                      <button
                        onClick={() => handleResolveReport(r._id, 'suspend_target')}
                        className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold text-xs shadow-xs"
                      >
                        Suspend Reported User
                      </button>
                      <button
                        onClick={() => handleResolveReport(r._id, 'ban_target')}
                        className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow-xs"
                      >
                        Ban Reported User
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: CATALOGS & MASTER DATA */}
      {activeTab === 'catalogs' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Manage Platform Catalog Data</h3>
            <p className="text-xs text-slate-500 mt-1">
              Add standardized universities, destination cities, and Indian states to keep search filters clean.
            </p>
          </div>

          {catalogMessage && (
            <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold">
              {catalogMessage}
            </div>
          )}

          <form onSubmit={handleAddCatalog} className="space-y-4 max-w-lg">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Catalog Item Type
              </label>
              <select
                value={catalogType}
                onChange={(e) => setCatalogType(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="country">Country</option>
                <option value="city">Destination City</option>
                <option value="university">University</option>
                <option value="indian_state">Indian State</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Name / Label
              </label>
              <input
                type="text"
                required
                value={catalogName}
                onChange={(e) => setCatalogName(e.target.value)}
                placeholder="e.g. University of British Columbia or Munich"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Parent (e.g. Country for City/University)
              </label>
              <input
                type="text"
                value={catalogParent}
                onChange={(e) => setCatalogParent(e.target.value)}
                placeholder="e.g. Canada or Germany"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-xs transition"
            >
              Add Catalog Entry
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
