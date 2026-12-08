const express = require('express');
const router = express.Router();
const {
  getMyProfile,
  updateMyProfile,
  getProfileById,
  searchProfiles,
  getRecommendations,
} = require('../controllers/profileController');
const { authenticate } = require('../middleware/auth');

// Optional auth helper to decode user if present, but allow public browsing
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authenticate(req, res, next);
  }
  next();
};

router.get('/me', authenticate, getMyProfile);
router.put('/me', authenticate, updateMyProfile);
router.get('/search', optionalAuth, searchProfiles);
router.get('/recommendations', authenticate, getRecommendations);
router.get('/:id', optionalAuth, getProfileById);

module.exports = router;
