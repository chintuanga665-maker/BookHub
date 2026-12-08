const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    reporterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    targetUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    targetType: {
      type: String,
      enum: ['user', 'profile', 'message', 'experience', 'help_request'],
      default: 'user',
    },
    reason: {
      type: String,
      required: true,
      enum: [
        'harassment',
        'unsolicited_contact',
        'fake_profile',
        'fraud_or_scam',
        'inappropriate_content',
        'commercial_spam',
        'other',
      ],
    },
    details: {
      type: String,
      default: '',
      maxLength: 1000,
    },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'dismissed', 'action_taken'],
      default: 'pending',
    },
    adminNotes: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Report', reportSchema);
