const express = require('express');
const router = express.Router();
const {
  getConversations,
  getMessagesWithUser,
  sendMessage,
  markAsRead,
} = require('../controllers/messageController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.get('/conversations', getConversations);
router.get('/:recipientId', getMessagesWithUser);
router.post('/:recipientId', sendMessage);
router.put('/:recipientId/read', markAsRead);

module.exports = router;
