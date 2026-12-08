const Experience = require('../models/Experience');
const Profile = require('../models/Profile');

const createExperience = async (req, res) => {
  try {
    const { title, content, destinationCountry, destinationCity, university, course, tags } = req.body;

    if (!title || !content || !destinationCountry || !destinationCity) {
      return res.status(400).json({ message: 'Title, content, destination country and city are required.' });
    }

    const experience = await Experience.create({
      authorId: req.user._id,
      title: title.trim(),
      content: content.trim(),
      destinationCountry: destinationCountry.trim(),
      destinationCity: destinationCity.trim(),
      university: university ? university.trim() : '',
      course: course ? course.trim() : '',
      tags: Array.isArray(tags) ? tags : [],
    });

    res.status(201).json({ message: 'Experience story published successfully.', experience });
  } catch (err) {
    res.status(500).json({ message: 'Error publishing experience.', error: err.message });
  }
};

const getExperiences = async (req, res) => {
  try {
    const { country, city, tag, q } = req.query;
    const query = {};

    if (country) {
      query.destinationCountry = new RegExp(`^${country.trim()}$`, 'i');
    }
    if (city) {
      query.destinationCity = new RegExp(city.trim(), 'i');
    }
    if (tag) {
      query.tags = tag;
    }
    if (q) {
      const regex = new RegExp(q.trim(), 'i');
      query.$or = [{ title: regex }, { content: regex }, { tags: regex }];
    }

    const stories = await Experience.find(query)
      .populate('authorId', 'role isUniversityVerified isEmailVerified isIdentityVerified')
      .sort({ createdAt: -1 });

    const enriched = await Promise.all(
      stories.map(async (story) => {
        const authorProfile = await Profile.findOne({ userId: story.authorId._id });
        const obj = story.toObject();
        obj.authorProfile = authorProfile ? authorProfile.toPublicJSON() : null;
        obj.likesCount = (obj.likes || []).length;
        obj.hasLiked = req.user ? (obj.likes || []).some((id) => id.toString() === req.user._id.toString()) : false;
        return obj;
      })
    );

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching experience stories.', error: err.message });
  }
};

const getExperienceById = async (req, res) => {
  try {
    const story = await Experience.findById(req.params.id).populate(
      'authorId',
      'role isUniversityVerified isEmailVerified isIdentityVerified'
    );

    if (!story) {
      return res.status(404).json({ message: 'Experience story not found.' });
    }

    const authorProfile = await Profile.findOne({ userId: story.authorId._id });
    const obj = story.toObject();
    obj.authorProfile = authorProfile ? authorProfile.toPublicJSON() : null;
    obj.likesCount = (obj.likes || []).length;
    obj.hasLiked = req.user ? (obj.likes || []).some((id) => id.toString() === req.user._id.toString()) : false;

    res.json(obj);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching story details.', error: err.message });
  }
};

const toggleLike = async (req, res) => {
  try {
    const story = await Experience.findById(req.params.id);
    if (!story) {
      return res.status(404).json({ message: 'Story not found.' });
    }

    const userIdStr = req.user._id.toString();
    const index = story.likes.findIndex((id) => id.toString() === userIdStr);

    if (index > -1) {
      story.likes.splice(index, 1);
    } else {
      story.likes.push(req.user._id);
    }

    await story.save();
    res.json({
      message: 'Reaction updated.',
      likesCount: story.likes.length,
      hasLiked: index === -1,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error toggling like.', error: err.message });
  }
};

module.exports = {
  createExperience,
  getExperiences,
  getExperienceById,
  toggleLike,
};
