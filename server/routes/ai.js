const express = require('express');
const Job = require('../models/Job');
const jwt = require('jsonwebtoken');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

// JWT auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

// Extract skills (stub)
router.post('/extract-skills', authenticateToken, (req, res) => {
  try {
    const { bio } = req.body;
    
    if (!bio) {
      return res.status(400).json({ error: 'Bio is required' });
    }
    
    // Improved skill extraction: filter out common words and short words
    const commonWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'mine', 'yours', 'hers', 'ours', 'theirs'];
    
    const words = bio
      .toLowerCase()
      .split(/\W+/)
      .filter(word => 
        word.length > 2 && 
        !commonWords.includes(word) && 
        !/^\d+$/.test(word)
      );
    
    // Remove duplicates and take top 5
    const uniqueWords = [...new Set(words)];
    const skills = uniqueWords.slice(0, 5);
    
    res.json({ skills });
  } catch (error) {
    res.status(500).json({ error: 'Failed to extract skills' });
  }
});

// Suggest jobs (stub)
router.post('/suggest-jobs', authenticateToken, async (req, res) => {
  try {
    const { skills } = req.body;
    
    if (!skills || !Array.isArray(skills)) {
      return res.status(400).json({ error: 'Skills array is required' });
    }
    
    // Find jobs that match any of the user's skills
    const jobs = await Job.find({ 
      skills: { $in: skills } 
    })
    .populate('postedBy', 'name')
    .limit(5)
    .sort({ createdAt: -1 });
    
    res.json({ jobs });
  } catch (error) {
    res.status(500).json({ error: 'Failed to suggest jobs' });
  }
});

module.exports = router; 