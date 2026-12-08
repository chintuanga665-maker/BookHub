const User = require('../models/User');
const Profile = require('../models/Profile');
const Connection = require('../models/Connection');
const HelpRequest = require('../models/HelpRequest');
const Experience = require('../models/Experience');
const Report = require('../models/Report');
const Catalog = require('../models/Catalog');

const getStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalStudents,
      totalAbroadMembers,
      totalConnections,
      totalHelpRequests,
      totalExperiences,
      pendingReports,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'abroad_member' }),
      Connection.countDocuments({ status: 'accepted' }),
      HelpRequest.countDocuments(),
      Experience.countDocuments(),
      Report.countDocuments({ status: 'pending' }),
    ]);

    res.json({
      totalUsers,
      totalStudents,
      totalAbroadMembers,
      totalConnections,
      totalHelpRequests,
      totalExperiences,
      pendingReports,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching stats.', error: err.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const { role, status, q } = req.query;
    const query = {};

    if (role) query.role = role;
    if (status) query.status = status;
    if (q) query.email = new RegExp(q.trim(), 'i');

    const users = await User.find(query).select('-passwordHash').sort({ createdAt: -1 });

    const enriched = await Promise.all(
      users.map(async (u) => {
        const profile = await Profile.findOne({ userId: u._id });
        return {
          user: u,
          profile: profile ? profile.toObject() : null,
        };
      })
    );

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching users.', error: err.message });
  }
};

const updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'active' | 'suspended' | 'banned'

    if (!['active', 'suspended', 'banned'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status.' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.status = status;
    await user.save();

    res.json({ message: `User status updated to ${status}.`, user });
  } catch (err) {
    res.status(500).json({ message: 'Error updating user status.', error: err.message });
  }
};

const toggleVerification = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, value } = req.body; // type: 'email' | 'phone' | 'university' | 'identity'

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (type === 'email') user.isEmailVerified = Boolean(value);
    if (type === 'phone') user.isPhoneVerified = Boolean(value);
    if (type === 'university') user.isUniversityVerified = Boolean(value);
    if (type === 'identity') user.isIdentityVerified = Boolean(value);

    await user.save();
    res.json({ message: 'Verification badge updated.', user });
  } catch (err) {
    res.status(500).json({ message: 'Error updating verification.', error: err.message });
  }
};

const getReports = async (req, res) => {
  try {
    const reports = await Report.find()
      .populate('reporterId', 'email role')
      .populate('targetUserId', 'email role status')
      .sort({ createdAt: -1 });

    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching reports.', error: err.message });
  }
};

const resolveReport = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes, action } = req.body;

    const report = await Report.findById(id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found.' });
    }

    if (status) report.status = status;
    if (adminNotes) report.adminNotes = adminNotes;

    if (action === 'suspend_target') {
      await User.findByIdAndUpdate(report.targetUserId, { status: 'suspended' });
      report.status = 'action_taken';
    } else if (action === 'ban_target') {
      await User.findByIdAndUpdate(report.targetUserId, { status: 'banned' });
      report.status = 'action_taken';
    }

    await report.save();
    res.json({ message: 'Report updated successfully.', report });
  } catch (err) {
    res.status(500).json({ message: 'Error resolving report.', error: err.message });
  }
};

const createReport = async (req, res) => {
  try {
    const { targetUserId, targetType, reason, details } = req.body;
    const reporterId = req.user._id;

    if (!targetUserId || !reason) {
      return res.status(400).json({ message: 'Target user and reason are required.' });
    }

    const report = await Report.create({
      reporterId,
      targetUserId,
      targetType: targetType || 'user',
      reason,
      details: details || '',
      status: 'pending',
    });

    res.status(201).json({ message: 'Report submitted. Our trust & safety team will review it.', report });
  } catch (err) {
    res.status(500).json({ message: 'Error filing report.', error: err.message });
  }
};

const getCatalogs = async (req, res) => {
  try {
    const { type, parent } = req.query;
    const query = {};
    if (type) query.type = type;
    if (parent) query.parent = parent;

    const items = await Catalog.find(query).sort({ name: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching catalogs.', error: err.message });
  }
};

const createCatalogItem = async (req, res) => {
  try {
    const { type, name, parent, meta } = req.body;
    if (!type || !name) {
      return res.status(400).json({ message: 'Type and name are required.' });
    }

    const item = await Catalog.create({
      type,
      name: name.trim(),
      parent: parent ? parent.trim() : '',
      meta: meta || {},
    });

    res.status(201).json({ message: 'Catalog entry added.', item });
  } catch (err) {
    res.status(500).json({ message: 'Error adding catalog entry.', error: err.message });
  }
};

module.exports = {
  getStats,
  getUsers,
  updateUserStatus,
  toggleVerification,
  getReports,
  resolveReport,
  createReport,
  getCatalogs,
  createCatalogItem,
};
