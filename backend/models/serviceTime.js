const mongoose = require('mongoose');

const serviceTimeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  hours: {
    type: Number,
    required: true,
    min: 0,
  },
  placements: {
    type: Number,
    default: 0,
    min: 0,
  },
  notes: {
    type: String,
    maxlength: 500,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('ServiceTime', serviceTimeSchema);