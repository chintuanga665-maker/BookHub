const mongoose = require('mongoose');

const catalogSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['country', 'city', 'university', 'indian_state', 'category'],
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    parent: {
      type: String,
      default: '', // e.g. Country for City, State for District
      trim: true,
    },
    meta: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Catalog', catalogSchema);
