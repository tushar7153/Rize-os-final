const express = require('express');
const Job = require('../models/Job');
const User = require('../models/User');
const router = express.Router();

// Simple auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  // For now, we'll just check if token exists
  // In production, you should verify the JWT token properly
  try {
    // Basic token validation - you can enhance this with proper JWT verification
    if (token.length < 10) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// Get all jobs, filter by skill/location (public)
router.get('/', async (req, res) => {
  const { skill, location } = req.query;
  const filter = {};
  if (skill) filter.skills = skill;
  if (location) filter.location = location;
  const jobs = await Job.find(filter).populate('postedBy', 'name');
  res.json(jobs);
});

// Create job (requires authentication)
router.post('/', authenticateToken, async (req, res) => {
  try {
    // For testing purposes, we'll use the existing user or create a temporary one
    let userId = req.body.postedBy;
    
    if (!userId || userId === 'me') {
      // Try to find an existing user, or create a test user
      let user = await User.findOne();
      if (!user) {
        // Create a test user if none exists
        user = new User({
          name: 'Test User',
          email: 'test@example.com',
          password: 'password123'
        });
        await user.save();
      }
      userId = user._id;
    }
    
    const jobData = {
      ...req.body,
      postedBy: userId,
      isPaid: req.body.isPaid || false
    };
    
    const job = new Job(jobData);
    await job.save();
    
    // Populate the postedBy field before sending response
    await job.populate('postedBy', 'name');
    
    res.status(201).json(job);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get job by id (public)
router.get('/:id', async (req, res) => {
  const job = await Job.findById(req.params.id).populate('postedBy', 'name');
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

// Job match score (stub logic)
router.post('/match', async (req, res) => {
  const { userSkills, jobDescription } = req.body;
  // Dummy match: count overlapping words
  const jobWords = jobDescription ? jobDescription.split(/\W+/) : [];
  const overlap = userSkills.filter(skill => jobWords.includes(skill));
  const score = Math.min(100, overlap.length * 20);
  res.json({ score });
});

// Suggest jobs based on skills (dummy logic)
router.post('/suggest', async (req, res) => {
  const { skills } = req.body;
  const jobs = await Job.find({ skills: { $in: skills } }).limit(5);
  res.json({ jobs });
});

module.exports = router; 