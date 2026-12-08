const Profile = require('../models/Profile');
const User = require('../models/User');
const Connection = require('../models/Connection');
const { calculateMatchScore } = require('../utils/matching');

const getMyProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) {
      profile = await Profile.create({
        userId: req.user._id,
        fullName: 'Member',
        role: req.user.role,
      });
    }
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving profile.', error: err.message });
  }
};

const updateMyProfile = async (req, res) => {
  try {
    const {
      fullName,
      avatar,
      bio,
      indianBackground,
      destination,
      education,
      career,
      movedAbroadYear,
      isWillingToHelpNewcomers,
      helpCategories,
      contactPreferences,
    } = req.body;

    let profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) {
      profile = new Profile({ userId: req.user._id, role: req.user.role });
    }

    if (fullName) profile.fullName = fullName.trim();
    if (avatar !== undefined) profile.avatar = avatar;
    if (bio !== undefined) profile.bio = bio;
    if (indianBackground) profile.indianBackground = { ...profile.indianBackground, ...indianBackground };
    if (destination) profile.destination = { ...profile.destination, ...destination };
    if (education) profile.education = { ...profile.education, ...education };
    if (career) profile.career = { ...profile.career, ...career };
    if (movedAbroadYear !== undefined) profile.movedAbroadYear = movedAbroadYear;
    if (isWillingToHelpNewcomers !== undefined) {
      profile.isWillingToHelpNewcomers = Boolean(isWillingToHelpNewcomers);
    }
    if (helpCategories && Array.isArray(helpCategories)) {
      profile.helpCategories = helpCategories;
    }
    if (contactPreferences) {
      profile.contactPreferences = {
        ...profile.contactPreferences,
        ...contactPreferences,
      };
    }

    await profile.save();
    res.json({ message: 'Profile updated successfully.', profile });
  } catch (err) {
    res.status(500).json({ message: 'Error updating profile.', error: err.message });
  }
};

const getProfileById = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const targetUser = await User.findById(targetUserId).select('-passwordHash');
    if (!targetUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const targetProfile = await Profile.findOne({ userId: targetUserId });
    if (!targetProfile) {
      return res.status(404).json({ message: 'Profile not found.' });
    }

    // Check relationship if viewer is authenticated
    let isConnected = false;
    let phoneShared = false;
    let connectionStatus = 'none'; // 'none' | 'pending_sent' | 'pending_received' | 'accepted'

    if (req.user) {
      const viewerId = req.user._id;

      if (viewerId.toString() === targetUserId.toString()) {
        // Own profile
        return res.json({
          user: targetUser,
          profile: targetProfile,
          isSelf: true,
        });
      }

      const connection = await Connection.findOne({
        $or: [
          { requesterId: viewerId, recipientId: targetUserId },
          { requesterId: targetUserId, recipientId: viewerId },
        ],
      });

      if (connection) {
        if (connection.status === 'accepted') {
          isConnected = true;
          connectionStatus = 'accepted';

          // Check if phone was shared to viewer
          const isViewerRequester = connection.requesterId.toString() === viewerId.toString();
          if (isViewerRequester && connection.phoneSharedByRecipient) {
            phoneShared = true;
          } else if (!isViewerRequester && connection.phoneSharedByRequester) {
            phoneShared = true;
          }

          // Check auto phone share policy
          if (targetProfile.contactPreferences.phoneSharingPolicy === 'after_connection') {
            phoneShared = true;
          }
        } else if (connection.status === 'pending') {
          connectionStatus =
            connection.requesterId.toString() === viewerId.toString()
              ? 'pending_sent'
              : 'pending_received';
        }
      }
    }

    const publicProfile = targetProfile.toPublicJSON(req.user ? req.user._id : null, isConnected, phoneShared);

    res.json({
      user: {
        id: targetUser._id,
        role: targetUser.role,
        isEmailVerified: targetUser.isEmailVerified,
        isPhoneVerified: targetUser.isPhoneVerified,
        isUniversityVerified: targetUser.isUniversityVerified,
        isIdentityVerified: targetUser.isIdentityVerified,
        createdAt: targetUser.createdAt,
      },
      profile: publicProfile,
      isConnected,
      connectionStatus,
      phoneShared,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving profile.', error: err.message });
  }
};

const searchProfiles = async (req, res) => {
  try {
    const {
      state,
      district,
      city,
      language,
      destinationCountry,
      destinationCity,
      university,
      course,
      profession,
      willingToHelp,
      role,
      q,
    } = req.query;

    const query = {};

    // Don't return self
    if (req.user) {
      query.userId = { $ne: req.user._id };
    }

    if (role) {
      query.role = role;
    }

    if (state) {
      query['indianBackground.state'] = new RegExp(`^${state.trim()}$`, 'i');
    }
    if (district) {
      query['indianBackground.district'] = new RegExp(district.trim(), 'i');
    }
    if (city) {
      query['indianBackground.city'] = new RegExp(city.trim(), 'i');
    }
    if (language) {
      query['indianBackground.languages'] = { $in: [new RegExp(`^${language.trim()}$`, 'i')] };
    }
    if (destinationCountry) {
      query['destination.country'] = new RegExp(`^${destinationCountry.trim()}$`, 'i');
    }
    if (destinationCity) {
      query['destination.city'] = new RegExp(destinationCity.trim(), 'i');
    }
    if (university) {
      query['education.university'] = new RegExp(university.trim(), 'i');
    }
    if (course) {
      query['education.course'] = new RegExp(course.trim(), 'i');
    }
    if (profession) {
      query['career.profession'] = new RegExp(profession.trim(), 'i');
    }
    if (willingToHelp === 'true') {
      query.isWillingToHelpNewcomers = true;
    }

    if (q) {
      const regex = new RegExp(q.trim(), 'i');
      query.$or = [
        { fullName: regex },
        { 'indianBackground.city': regex },
        { 'indianBackground.state': regex },
        { 'destination.city': regex },
        { 'destination.country': regex },
        { 'education.university': regex },
        { 'education.course': regex },
        { 'career.profession': regex },
      ];
    }

    const profiles = await Profile.find(query).populate('userId', 'isEmailVerified isUniversityVerified isIdentityVerified role status');

    // Filter out banned/suspended users and sanitize public profiles
    const sanitized = profiles
      .filter((p) => p.userId && p.userId.status === 'active')
      .map((p) => {
        const obj = p.toPublicJSON();
        obj.verification = {
          isEmailVerified: p.userId.isEmailVerified,
          isUniversityVerified: p.userId.isUniversityVerified,
          isIdentityVerified: p.userId.isIdentityVerified,
        };
        return obj;
      });

    res.json(sanitized);
  } catch (err) {
    res.status(500).json({ message: 'Error searching profiles.', error: err.message });
  }
};

const getRecommendations = async (req, res) => {
  try {
    const myProfile = await Profile.findOne({ userId: req.user._id });
    if (!myProfile) {
      return res.status(404).json({ message: 'Profile not found. Please complete your profile first.' });
    }

    // Look for abroad members or peers in same destination
    const candidateQuery = {
      userId: { $ne: req.user._id },
    };

    // If caller is student, prioritize abroad_members
    if (req.user.role === 'student') {
      candidateQuery.role = 'abroad_member';
    }

    const candidates = await Profile.find(candidateQuery).populate(
      'userId',
      'isEmailVerified isUniversityVerified isIdentityVerified role status'
    );

    const scored = candidates
      .filter((c) => c.userId && c.userId.status === 'active')
      .map((c) => {
        const { score, reasons } = calculateMatchScore(myProfile, c);
        const obj = c.toPublicJSON();
        obj.verification = {
          isEmailVerified: c.userId.isEmailVerified,
          isUniversityVerified: c.userId.isUniversityVerified,
          isIdentityVerified: c.userId.isIdentityVerified,
        };
        return {
          ...obj,
          matchScore: score,
          matchReasons: reasons,
        };
      })
      .filter((item) => item.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);

    res.json(scored);
  } catch (err) {
    res.status(500).json({ message: 'Error calculating recommendations.', error: err.message });
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getProfileById,
  searchProfiles,
  getRecommendations,
};
