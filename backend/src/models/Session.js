const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
  {
    algorithm: {
      type: String,
      required: true,
      enum: ['bubble', 'selection', 'insertion', 'merge', 'quick', 'bfs', 'dfs'],
    },
    arrayInput: {
      type: [Number],
      default: [],
    },
    arraySize: {
      type: Number,
      default: 30,
    },
    speed: {
      type: Number,
      default: 50,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    stepCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Session = mongoose.model('Session', sessionSchema);
module.exports = Session;
