const mongoose = require('mongoose');

const connectionSchema = new mongoose.Schema(
  {
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recipientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'blocked'],
      default: 'pending',
    },
    note: {
      type: String,
      default: '',
      maxLength: 500,
    },
    // Explicit consent controls for phone exchange
    phoneSharedByRequester: {
      type: Boolean,
      default: false,
    },
    phoneSharedByRecipient: {
      type: Boolean,
      default: false,
    },
    phoneRequestedByRequester: {
      type: Boolean,
      default: false,
    },
    phoneRequestedByRecipient: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Prevent duplicate connections between same pair of users
connectionSchema.index({ requesterId: 1, recipientId: 1 }, { unique: true });

module.exports = mongoose.model('Connection', connectionSchema);
