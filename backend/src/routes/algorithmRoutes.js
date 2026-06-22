const express = require('express');
const router = express.Router();
const { getAlgorithms, getAlgorithmByKey } = require('../controllers/algorithmController');

router.route('/').get(getAlgorithms);
router.route('/:key').get(getAlgorithmByKey);

module.exports = router;
