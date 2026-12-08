const express = require('express');
const router = express.Router();
const {
  sendConnectionRequest,
  getConnections,
  respondConnection,
  requestPhone,
  sharePhone,
} = require('../controllers/connectionController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.post('/request', sendConnectionRequest);
router.get('/', getConnections);
router.put('/respond', respondConnection);
router.post('/request-phone', requestPhone);
router.post('/share-phone', sharePhone);

module.exports = router;
