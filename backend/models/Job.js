const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
    },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Internship', 'Contract', 'Remote'],
      default: 'Full-time',
    },
    category: {
      type: String,
      default: 'General',
    },
    skillsRequired: [{ type: String }],
    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    experienceRequired: {
      type: String,
      default: 'Not specified',
    },
    vacancies: { type: Number, default: 1 },
    status: {
      type: String,
      enum: ['open', 'closed'],
      default: 'open',
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    applicantsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Text index for search functionality
jobSchema.index({ title: 'text', company: 'text', skillsRequired: 'text' });

module.exports = mongoose.model('Job', jobSchema);
