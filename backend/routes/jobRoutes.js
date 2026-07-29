const express = require('express');
const router = express.Router();
const {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
} = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

// Specific route before dynamic :id route
router.get('/recruiter/my-jobs', protect, authorize('recruiter'), getMyJobs);

router.route('/')
  .post(protect, authorize('recruiter'), createJob)
  .get(getJobs);

router.route('/:id')
  .get(getJobById)
  .put(protect, authorize('recruiter'), updateJob)
  .delete(protect, authorize('recruiter'), deleteJob);

module.exports = router;
