const express = require('express');
const router = express.Router();
const {
  createHelpRequest,
  getHelpRequests,
  getWillingHelpers,
  respondToHelpRequest,
  updateHelpRequestStatus,
} = require('../controllers/helpRequestController');
const { authenticate } = require('../middleware/auth');

router.get('/', getHelpRequests);
router.get('/helpers', getWillingHelpers);

router.post('/', authenticate, createHelpRequest);
router.post('/:id/respond', authenticate, respondToHelpRequest);
router.put('/:id/status', authenticate, updateHelpRequestStatus);

module.exports = router;
