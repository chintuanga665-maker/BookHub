const express = require('express');
const router = express.Router();
const {
  createExperience,
  getExperiences,
  getExperienceById,
  toggleLike,
} = require('../controllers/experienceController');
const { authenticate } = require('../middleware/auth');

const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authenticate(req, res, next);
  }
  next();
};

router.get('/', optionalAuth, getExperiences);
router.get('/:id', optionalAuth, getExperienceById);
router.post('/', authenticate, createExperience);
router.post('/:id/like', authenticate, toggleLike);

module.exports = router;
