const User = require('../models/User');

// @desc    Get logged-in user's profile
// @route   GET /api/profile
// @access  Private
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.json(user);
  } catch (error) {
    next(error);
  }
};

// @desc    Update logged-in user's profile
// @route   PUT /api/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const allowedFields =
      user.role === 'jobseeker'
        ? ['name', 'phone', 'location', 'bio', 'skills', 'resumeUrl', 'experience', 'education']
        : ['name', 'phone', 'location', 'bio', 'companyName', 'companyDescription'];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    });

    const updatedUser = await user.save();
    res.json(updatedUser);
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile };
