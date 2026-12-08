const HelpRequest = require('../models/HelpRequest');
const Profile = require('../models/Profile');
const User = require('../models/User');

const createHelpRequest = async (req, res) => {
  try {
    const { title, category, destinationCountry, destinationCity, description } = req.body;

    if (!title || !category || !destinationCountry || !destinationCity || !description) {
      return res.status(400).json({ message: 'All fields are required to create a help request.' });
    }

    const helpRequest = await HelpRequest.create({
      creatorId: req.user._id,
      title: title.trim(),
      category,
      destinationCountry: destinationCountry.trim(),
      destinationCity: destinationCity.trim(),
      description: description.trim(),
      status: 'open',
    });

    res.status(201).json({ message: 'Help request created successfully.', helpRequest });
  } catch (err) {
    res.status(500).json({ message: 'Error creating help request.', error: err.message });
  }
};

const getHelpRequests = async (req, res) => {
  try {
    const { country, city, category, status } = req.query;
    const query = {};

    if (country) {
      query.destinationCountry = new RegExp(`^${country.trim()}$`, 'i');
    }
    if (city) {
      query.destinationCity = new RegExp(city.trim(), 'i');
    }
    if (category) {
      query.category = category;
    }
    if (status) {
      query.status = status;
    }

    const requests = await HelpRequest.find(query)
      .populate('creatorId', 'role isUniversityVerified isEmailVerified isIdentityVerified status')
      .populate('responses.responderId', 'role isUniversityVerified isEmailVerified isIdentityVerified')
      .sort({ createdAt: -1 });

    // Enrich with creator profile
    const enriched = await Promise.all(
      requests.map(async (reqDoc) => {
        const creatorProfile = await Profile.findOne({ userId: reqDoc.creatorId._id });
        const obj = reqDoc.toObject();
        obj.creatorProfile = creatorProfile ? creatorProfile.toPublicJSON() : null;

        // Enrich responder profiles
        obj.responses = await Promise.all(
          (obj.responses || []).map(async (resp) => {
            const respProfile = await Profile.findOne({ userId: resp.responderId._id });
            return {
              ...resp,
              responderProfile: respProfile ? respProfile.toPublicJSON() : null,
            };
          })
        );

        return obj;
      })
    );

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching help requests.', error: err.message });
  }
};

const getWillingHelpers = async (req, res) => {
  try {
    const { city, country, category } = req.query;
    const query = {
      role: 'abroad_member',
      isWillingToHelpNewcomers: true,
    };

    if (city) {
      query['destination.city'] = new RegExp(city.trim(), 'i');
    }
    if (country) {
      query['destination.country'] = new RegExp(`^${country.trim()}$`, 'i');
    }
    if (category) {
      query.helpCategories = category;
    }

    const helpers = await Profile.find(query).populate(
      'userId',
      'isEmailVerified isUniversityVerified isIdentityVerified role status'
    );

    const sanitized = helpers
      .filter((h) => h.userId && h.userId.status === 'active')
      .map((h) => {
        const obj = h.toPublicJSON();
        obj.verification = {
          isEmailVerified: h.userId.isEmailVerified,
          isUniversityVerified: h.userId.isUniversityVerified,
          isIdentityVerified: h.userId.isIdentityVerified,
        };
        return obj;
      });

    res.json(sanitized);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving willing helpers.', error: err.message });
  }
};

const respondToHelpRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;
    const responderId = req.user._id;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Response message cannot be empty.' });
    }

    const helpRequest = await HelpRequest.findById(id);
    if (!helpRequest) {
      return res.status(404).json({ message: 'Help request not found.' });
    }

    helpRequest.responses.push({
      responderId,
      message: message.trim(),
      createdAt: new Date(),
    });

    if (helpRequest.status === 'open') {
      helpRequest.status = 'responded';
    }

    await helpRequest.save();

    res.json({ message: 'Response added successfully.', helpRequest });
  } catch (err) {
    res.status(500).json({ message: 'Error responding to help request.', error: err.message });
  }
};

const updateHelpRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user._id;

    const validStatuses = ['open', 'responded', 'connected', 'resolved', 'closed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const helpRequest = await HelpRequest.findById(id);
    if (!helpRequest) {
      return res.status(404).json({ message: 'Help request not found.' });
    }

    // Only creator or admin can update status
    if (helpRequest.creatorId.toString() !== userId.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update status of this request.' });
    }

    helpRequest.status = status;
    await helpRequest.save();

    res.json({ message: 'Status updated successfully.', helpRequest });
  } catch (err) {
    res.status(500).json({ message: 'Error updating status.', error: err.message });
  }
};

module.exports = {
  createHelpRequest,
  getHelpRequests,
  getWillingHelpers,
  respondToHelpRequest,
  updateHelpRequestStatus,
};
