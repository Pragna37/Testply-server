const express = require('express');
const router = express.Router();
const { createApplication, getAllApplications, getApplicationById } = require('../controllers/applicationController');
const { validateApplication } = require('../middleware/validate');
const { protect } = require('../middleware/auth');

router.post('/', protect, validateApplication, createApplication);
router.get('/', protect, getAllApplications);
router.get('/:id', protect, getApplicationById);

module.exports = router;