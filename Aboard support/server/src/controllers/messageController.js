const Message = require('../models/Message');
const Connection = require('../models/Connection');
const Profile = require('../models/Profile');
const User = require('../models/User');

const getConversationId = (id1, id2) => {
  return [id1.toString(), id2.toString()].sort().join('_');
};

const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;

    // Find all accepted connections first
    const connections = await Connection.find({
      $or: [{ requesterId: userId }, { recipientId: userId }],
      status: 'accepted',
    });

    const conversationList = await Promise.all(
      connections.map(async (conn) => {
        const isRequester = conn.requesterId.toString() === userId.toString();
        const peerId = isRequester ? conn.recipientId : conn.requesterId;
        const convId = getConversationId(userId, peerId);

        const lastMessage = await Message.findOne({ conversationId: convId })
          .sort({ createdAt: -1 });

        const unreadCount = await Message.countDocuments({
          conversationId: convId,
          recipientId: userId,
          isRead: false,
        });

        const peerUser = await User.findById(peerId).select('role status isUniversityVerified isEmailVerified isIdentityVerified');
        const peerProfile = await Profile.findOne({ userId: peerId });

        const isRequesterOfPeer = conn.requesterId.toString() === userId.toString();
        const peerPhoneShared = isRequesterOfPeer ? conn.phoneSharedByRecipient : conn.phoneSharedByRequester;

        return {
          peerId,
          peerUser,
          peerProfile: peerProfile ? peerProfile.toPublicJSON(userId, true, peerPhoneShared) : null,
          lastMessage: lastMessage ? {
            text: lastMessage.text,
            createdAt: lastMessage.createdAt,
            senderId: lastMessage.senderId,
          } : null,
          unreadCount,
          connectionId: conn._id,
        };
      })
    );

    // Sort by most recent message or update
    conversationList.sort((a, b) => {
      const timeA = a.lastMessage ? new Date(a.lastMessage.createdAt).getTime() : 0;
      const timeB = b.lastMessage ? new Date(b.lastMessage.createdAt).getTime() : 0;
      return timeB - timeA;
    });

    res.json(conversationList);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving conversations.', error: err.message });
  }
};

const getMessagesWithUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const peerId = req.params.recipientId;

    // Verify active accepted connection
    const connection = await Connection.findOne({
      $or: [
        { requesterId: userId, recipientId: peerId },
        { requesterId: peerId, recipientId: userId },
      ],
      status: 'accepted',
    });

    if (!connection) {
      return res.status(403).json({
        message: 'You can only message users with whom you have an accepted connection.',
      });
    }

    const convId = getConversationId(userId, peerId);
    const messages = await Message.find({ conversationId: convId }).sort({ createdAt: 1 });

    // Mark peer's messages as read
    await Message.updateMany(
      { conversationId: convId, recipientId: userId, isRead: false },
      { isRead: true }
    );

    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching messages.', error: err.message });
  }
};

const sendMessage = async (req, res) => {
  try {
    const userId = req.user._id;
    const recipientId = req.params.recipientId;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Message text cannot be empty.' });
    }

    // Verify active connection
    const connection = await Connection.findOne({
      $or: [
        { requesterId: userId, recipientId },
        { requesterId: recipientId, recipientId: userId },
      ],
      status: 'accepted',
    });

    if (!connection) {
      return res.status(403).json({
        message: 'You can only message users with whom you have an accepted connection.',
      });
    }

    const convId = getConversationId(userId, recipientId);
    const message = await Message.create({
      conversationId: convId,
      senderId: userId,
      recipientId,
      text: text.trim(),
    });

    // Notify realtime socket if attached to app
    const io = req.app.get('io');
    if (io) {
      io.to(recipientId.toString()).emit('receive_message', {
        message,
        senderId: userId,
      });
    }

    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: 'Error sending message.', error: err.message });
  }
};

const markAsRead = async (req, res) => {
  try {
    const userId = req.user._id;
    const peerId = req.params.recipientId;
    const convId = getConversationId(userId, peerId);

    await Message.updateMany(
      { conversationId: convId, recipientId: userId, isRead: false },
      { isRead: true }
    );

    res.json({ message: 'Messages marked as read.' });
  } catch (err) {
    res.status(500).json({ message: 'Error marking messages as read.', error: err.message });
  }
};

module.exports = {
  getConversations,
  getMessagesWithUser,
  sendMessage,
  markAsRead,
};
