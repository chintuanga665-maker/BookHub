const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Profile = require('../models/Profile');
const { JWT_SECRET } = require('../middleware/auth');

const register = async (req, res) => {
  try {
    const { email, password, fullName, role, destinationCountry, destinationCity } = req.body;

    if (!email || !password || !fullName) {
      return res.status(400).json({ message: 'Email, password, and full name are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({ message: 'An account with this email already exists.' });
    }

    const validRole = ['student', 'abroad_member', 'admin'].includes(role) ? role : 'student';
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      email: email.toLowerCase().trim(),
      passwordHash,
      role: validRole,
      isEmailVerified: true,
    });

    // Create linked profile
    const profile = await Profile.create({
      userId: user._id,
      fullName: fullName.trim(),
      role: validRole,
      destination: {
        country: destinationCountry ? destinationCountry.trim() : '',
        city: destinationCity ? destinationCity.trim() : '',
      },
      isWillingToHelpNewcomers: validRole === 'abroad_member',
      contactPreferences: {
        phoneSharingPolicy: 'never',
      },
    });

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Account created successfully.',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
        isUniversityVerified: user.isUniversityVerified,
        isIdentityVerified: user.isIdentityVerified,
        status: user.status,
      },
      profile,
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error during registration.', error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (user.status === 'banned') {
      return res.status(403).json({ message: 'This account has been banned due to community guidelines violations.' });
    }
    if (user.status === 'suspended') {
      return res.status(403).json({ message: 'This account is temporarily suspended.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const profile = await Profile.findOne({ userId: user._id });
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      message: 'Logged in successfully.',
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
        isUniversityVerified: user.isUniversityVerified,
        isIdentityVerified: user.isIdentityVerified,
        status: user.status,
      },
      profile,
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login.', error: err.message });
  }
};

const getMe = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user._id });
    res.json({
      user: {
        id: req.user._id,
        email: req.user.email,
        role: req.user.role,
        isEmailVerified: req.user.isEmailVerified,
        isPhoneVerified: req.user.isPhoneVerified,
        isUniversityVerified: req.user.isUniversityVerified,
        isIdentityVerified: req.user.isIdentityVerified,
        status: req.user.status,
      },
      profile,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching user.', error: err.message });
  }
};

const updatePrivacySettings = async (req, res) => {
  try {
    const { phoneSharingPolicy, phoneNumber, phoneCountryCode, showEmail } = req.body;

    const profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found.' });
    }

    if (phoneSharingPolicy && ['never', 'after_connection', 'on_request'].includes(phoneSharingPolicy)) {
      profile.contactPreferences.phoneSharingPolicy = phoneSharingPolicy;
    }
    if (phoneNumber !== undefined) {
      profile.contactPreferences.phoneNumber = phoneNumber;
    }
    if (phoneCountryCode !== undefined) {
      profile.contactPreferences.phoneCountryCode = phoneCountryCode;
    }
    if (showEmail !== undefined) {
      profile.contactPreferences.showEmail = Boolean(showEmail);
    }

    await profile.save();
    res.json({ message: 'Privacy settings updated successfully.', profile });
  } catch (err) {
    res.status(500).json({ message: 'Server error updating privacy settings.', error: err.message });
  }
};

module.exports = {
  register,
  login,
  getMe,
  updatePrivacySettings,
};
