const Connection = require('../models/Connection');
const Profile = require('../models/Profile');
const User = require('../models/User');

const sendConnectionRequest = async (req, res) => {
  try {
    const { recipientId, note } = req.body;
    const requesterId = req.user._id;

    if (!recipientId) {
      return res.status(400).json({ message: 'Recipient ID is required.' });
    }

    if (requesterId.toString() === recipientId.toString()) {
      return res.status(400).json({ message: 'You cannot connect with yourself.' });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient || recipient.status !== 'active') {
      return res.status(404).json({ message: 'Recipient user not found or inactive.' });
    }

    let existingConnection = await Connection.findOne({
      $or: [
        { requesterId, recipientId },
        { requesterId: recipientId, recipientId: requesterId },
      ],
    });

    if (existingConnection) {
      if (existingConnection.status === 'accepted') {
        return res.status(400).json({ message: 'You are already connected.' });
      }
      if (existingConnection.status === 'pending') {
        return res.status(400).json({ message: 'A connection request is already pending.' });
      }
      if (existingConnection.status === 'blocked') {
        return res.status(403).json({ message: 'Unable to connect with this user.' });
      }
      // If rejected previously, allow re-requesting
      existingConnection.requesterId = requesterId;
      existingConnection.recipientId = recipientId;
      existingConnection.status = 'pending';
      existingConnection.note = note || '';
      await existingConnection.save();
      return res.json({ message: 'Connection request sent.', connection: existingConnection });
    }

    const connection = await Connection.create({
      requesterId,
      recipientId,
      status: 'pending',
      note: note || '',
    });

    res.status(201).json({ message: 'Connection request sent successfully.', connection });
  } catch (err) {
    res.status(500).json({ message: 'Error sending connection request.', error: err.message });
  }
};

const getConnections = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Accepted connections
    const acceptedDocs = await Connection.find({
      $or: [{ requesterId: userId }, { recipientId: userId }],
      status: 'accepted',
    }).populate('requesterId', 'email role isUniversityVerified isEmailVerified isIdentityVerified')
      .populate('recipientId', 'email role isUniversityVerified isEmailVerified isIdentityVerified');

    // 2. Incoming pending requests
    const incomingDocs = await Connection.find({
      recipientId: userId,
      status: 'pending',
    }).populate('requesterId', 'email role isUniversityVerified isEmailVerified isIdentityVerified');

    // 3. Outgoing pending requests
    const outgoingDocs = await Connection.find({
      requesterId: userId,
      status: 'pending',
    }).populate('recipientId', 'email role isUniversityVerified isEmailVerified isIdentityVerified');

    // Attach profile information for UI display
    const enrich = async (docs, getPeerId) => {
      return await Promise.all(
        docs.map(async (doc) => {
          const peerId = getPeerId(doc);
          const profile = await Profile.findOne({ userId: peerId });
          const isRequester = doc.requesterId._id ? doc.requesterId._id.toString() === userId.toString() : doc.requesterId.toString() === userId.toString();
          const peerPhoneShared = isRequester ? doc.phoneSharedByRecipient : doc.phoneSharedByRequester;

          return {
            connectionId: doc._id,
            status: doc.status,
            note: doc.note,
            createdAt: doc.createdAt,
            phoneSharedWithPeer: isRequester ? doc.phoneSharedByRequester : doc.phoneSharedByRecipient,
            peerPhoneShared,
            peerPhoneRequested: isRequester ? doc.phoneRequestedByRequester : doc.phoneRequestedByRecipient,
            peerUser: isRequester ? doc.recipientId : doc.requesterId,
            peerProfile: profile ? profile.toPublicJSON(userId, true, peerPhoneShared) : null,
          };
        })
      );
    };

    const accepted = await enrich(acceptedDocs, (d) =>
      d.requesterId._id.toString() === userId.toString() ? d.recipientId._id : d.requesterId._id
    );
    const incoming = await enrich(incomingDocs, (d) => d.requesterId._id);
    const outgoing = await enrich(outgoingDocs, (d) => d.recipientId._id);

    res.json({ accepted, incoming, outgoing });
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving connections.', error: err.message });
  }
};

const respondConnection = async (req, res) => {
  try {
    const { connectionId, action } = req.body; // action: 'accept' | 'reject'
    const userId = req.user._id;

    const connection = await Connection.findById(connectionId);
    if (!connection) {
      return res.status(404).json({ message: 'Connection request not found.' });
    }

    if (connection.recipientId.toString() !== userId.toString()) {
      return res.status(403).json({ message: 'You are not authorized to respond to this request.' });
    }

    if (action === 'accept') {
      connection.status = 'accepted';
      await connection.save();
      return res.json({ message: 'Connection accepted. You can now chat in-app.', connection });
    } else if (action === 'reject') {
      connection.status = 'rejected';
      await connection.save();
      return res.json({ message: 'Connection request declined.', connection });
    } else {
      return res.status(400).json({ message: 'Invalid action. Must be accept or reject.' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Error responding to connection.', error: err.message });
  }
};

const requestPhone = async (req, res) => {
  try {
    const { peerId } = req.body;
    const userId = req.user._id;

    const connection = await Connection.findOne({
      $or: [
        { requesterId: userId, recipientId: peerId },
        { requesterId: peerId, recipientId: userId },
      ],
      status: 'accepted',
    });

    if (!connection) {
      return res.status(400).json({ message: 'You must have an accepted connection first.' });
    }

    const isRequester = connection.requesterId.toString() === userId.toString();
    if (isRequester) {
      connection.phoneRequestedByRequester = true;
    } else {
      connection.phoneRequestedByRecipient = true;
    }

    await connection.save();
    res.json({ message: 'Phone request sent to your peer.', connection });
  } catch (err) {
    res.status(500).json({ message: 'Error requesting phone.', error: err.message });
  }
};

const sharePhone = async (req, res) => {
  try {
    const { peerId } = req.body;
    const userId = req.user._id;

    const connection = await Connection.findOne({
      $or: [
        { requesterId: userId, recipientId: peerId },
        { requesterId: peerId, recipientId: userId },
      ],
      status: 'accepted',
    });

    if (!connection) {
      return res.status(400).json({ message: 'You must have an accepted connection first.' });
    }

    const isRequester = connection.requesterId.toString() === userId.toString();
    if (isRequester) {
      connection.phoneSharedByRequester = true;
    } else {
      connection.phoneSharedByRecipient = true;
    }

    await connection.save();
    res.json({ message: 'Your phone number has been securely shared with your peer.', connection });
  } catch (err) {
    res.status(500).json({ message: 'Error sharing phone number.', error: err.message });
  }
};

module.exports = {
  sendConnectionRequest,
  getConnections,
  respondConnection,
  requestPhone,
  sharePhone,
};
