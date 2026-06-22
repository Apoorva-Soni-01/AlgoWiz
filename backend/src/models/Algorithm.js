const mongoose = require('mongoose');

const algorithmSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      enum: ['bubble', 'selection', 'insertion', 'merge', 'quick', 'bfs', 'dfs'],
    },
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['sorting', 'graph'],
      required: true,
    },
    timeComplexity: { type: String, required: true },
    spaceComplexity: { type: String, required: true },
    description: { type: String, default: '' },
    totalRuns: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Algorithm = mongoose.model('Algorithm', algorithmSchema);
module.exports = Algorithm;
