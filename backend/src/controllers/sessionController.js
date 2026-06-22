const Session = require('../models/Session');
const Algorithm = require('../models/Algorithm');

// @desc   Create a new session when user starts a visualization
// @route  POST /api/sessions
// @access Public
const createSession = async (req, res) => {
  try {
    const { algorithm, arrayInput, arraySize, speed } = req.body;

    const session = await Session.create({ algorithm, arrayInput, arraySize, speed });

    // Increment run count on the algorithm document
    await Algorithm.findOneAndUpdate({ key: algorithm }, { $inc: { totalRuns: 1 } });

    res.status(201).json(session);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc   Mark a session as completed
// @route  PATCH /api/sessions/:id/complete
// @access Public
const completeSession = async (req, res) => {
  try {
    const { stepCount } = req.body;
    const session = await Session.findByIdAndUpdate(
      req.params.id,
      { completedAt: new Date(), stepCount },
      { new: true }
    );
    if (!session) return res.status(404).json({ message: 'Session not found' });
    res.json(session);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc   Get all sessions (most recent first)
// @route  GET /api/sessions
// @access Public
const getSessions = async (req, res) => {
  try {
    const sessions = await Session.find().sort({ createdAt: -1 }).limit(50);
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get a single session by ID
// @route  GET /api/sessions/:id
// @access Public
const getSessionById = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ message: 'Session not found' });
    res.json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createSession, completeSession, getSessions, getSessionById };
