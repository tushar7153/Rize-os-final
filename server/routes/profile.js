const express = require('express');
const User = require('../models/User');
const multer = require('multer');
const path = require('path');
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

// Multer setup for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// Get profile
router.get('/', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update profile
router.put('/', authenticateToken, async (req, res) => {
  try {
    const { name, bio, linkedInUrl, skills } = req.body;
    
    // Only allow updating specific fields
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (bio !== undefined) updateData.bio = bio;
    if (linkedInUrl !== undefined) updateData.linkedInUrl = linkedInUrl;
    if (skills !== undefined) updateData.skills = skills;
    
    const user = await User.findByIdAndUpdate(
      req.user.id, 
      updateData, 
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Extract skills (stub AI logic)
router.post('/extract-skills', authenticateToken, async (req, res) => {
  try {
    const { bio } = req.body;
    if (!bio) {
      return res.status(400).json({ error: 'Bio is required' });
    }
    
    // Dummy skill extraction: pick 5 random words
    const words = bio.split(/\W+/).filter(word => word.length > 2);
    const skills = words.slice(0, 5);
    
    res.json({ skills });
  } catch (error) {
    res.status(500).json({ error: 'Failed to extract skills' });
  }
});

// Upload resume and extract skills
router.post('/upload-resume', authenticateToken, upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    // Stub: just use file name as text
    const text = req.file.originalname;
    // Dummy skill extraction
    const words = text.split(/\W+/).filter(word => word.length > 2);
    const skills = words.slice(0, 5);
    
    // Update user's resume URL
    await User.findByIdAndUpdate(req.user.id, { resumeUrl: req.file.filename });
    
    res.json({ skills, file: req.file.filename });
  } catch (error) {
    res.status(500).json({ error: 'Failed to upload resume' });
  }
});

module.exports = router; 