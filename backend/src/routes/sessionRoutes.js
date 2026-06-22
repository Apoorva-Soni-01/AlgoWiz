const express = require('express');
const router = express.Router();
const {
  createSession,
  completeSession,
  getSessions,
  getSessionById,
} = require('../controllers/sessionController');

router.route('/').get(getSessions).post(createSession);
router.route('/:id').get(getSessionById);
router.route('/:id/complete').patch(completeSession);

module.exports = router;
