const mongoose = require('mongoose');

const helpRequestSchema = new mongoose.Schema(
  {
    creatorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxLength: 150,
    },
    category: {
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
      required: true,
    },
    destinationCountry: {
      type: String,
      required: true,
      trim: true,
    },
    destinationCity: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      maxLength: 2000,
    },
    status: {
      type: String,
      enum: ['open', 'responded', 'connected', 'resolved', 'closed'],
      default: 'open',
    },
    responses: [
      {
        responderId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        message: {
          type: String,
          required: true,
          maxLength: 1000,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('HelpRequest', helpRequestSchema);
