const express = require('express');
const router = express.Router();
const { register, login, getMe, updatePrivacySettings } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, getMe);
router.put('/privacy', authenticate, updatePrivacySettings);

module.exports = router;
