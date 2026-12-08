const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    avatar: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      default: '',
      maxLength: 1000,
    },
    role: {
      type: String,
      enum: ['student', 'abroad_member', 'admin'],
      default: 'student',
    },
    // Origin in India
    indianBackground: {
      state: { type: String, default: '', trim: true },
      district: { type: String, default: '', trim: true },
      city: { type: String, default: '', trim: true },
      townVillage: { type: String, default: '', trim: true },
      languages: [{ type: String, trim: true }],
    },
    // Destination abroad
    destination: {
      country: { type: String, default: '', trim: true },
      stateRegion: { type: String, default: '', trim: true },
      city: { type: String, default: '', trim: true },
    },
    // Education credentials
    education: {
      university: { type: String, default: '', trim: true },
      course: { type: String, default: '', trim: true },
      degree: { type: String, default: '', trim: true },
      graduationYear: { type: Number },
    },
    // Career & Profession
    career: {
      profession: { type: String, default: '', trim: true },
      industry: { type: String, default: '', trim: true },
      careerGoal: { type: String, default: '', trim: true },
      yearsOfExperience: { type: Number, default: 0 },
    },
    // When moved abroad (if Abroad Member)
    movedAbroadYear: {
      type: String,
      default: '',
    },
    // Newcomer Support flags
    isWillingToHelpNewcomers: {
      type: Boolean,
      default: false,
    },
    helpCategories: [
      {
        type: String,
        enum: [
          'accommodation',
          'university',
          'transport',
          'sim',
          'banking',
          'groceries',
          'part_time',
          'indian_community',
          'general_guidance',
        ],
      },
    ],
    // Privacy & Contact controls
    contactPreferences: {
      phoneSharingPolicy: {
        type: String,
        enum: ['never', 'after_connection', 'on_request'],
        default: 'never',
      },
      phoneNumber: {
        type: String,
        default: '', // Encrypted or guarded; never sent in public profile payload
      },
      phoneCountryCode: {
        type: String,
        default: '+91',
      },
      showEmail: {
        type: Boolean,
        default: false,
      },
    },
  },
  { timestamps: true }
);

// Helper method to safely serialize profile for public/search viewing
profileSchema.methods.toPublicJSON = function (viewerUserId = null, isConnected = false, phoneShared = false) {
  const obj = this.toObject();

  // Strip strictly private data
  delete obj.contactPreferences.phoneNumber;
  delete obj.__v;

  // Only attach contact details if viewer has explicit permission
  if (phoneShared && this.contactPreferences.phoneNumber) {
    obj.revealedPhone = `${this.contactPreferences.phoneCountryCode || ''} ${this.contactPreferences.phoneNumber}`.trim();
  }

  return obj;
};

module.exports = mongoose.model('Profile', profileSchema);
