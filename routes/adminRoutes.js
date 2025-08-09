const express = require('express');
const { getAdminEvents } = require('../controllers/adminController');
const { protect, admin } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/events', protect, admin, getAdminEvents);

module.exports = router;
