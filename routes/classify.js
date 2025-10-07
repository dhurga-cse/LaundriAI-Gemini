const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

// Dummy Gemini classifier
function classifyDescription(description) {
  if (description.toLowerCase().includes('hoodie')) {
    return 'Clothing item, hostel common area. Tags: #blackhoodie #lostfound';
  }
  return 'Unclassified item';
}

// Protected route
router.post('/classify', authMiddleware, (req, res) => {
  const { description } = req.body;
  if (!description) {
    return res.status(400).json({ error: 'Description is required' });
  }

  const result = classifyDescription(description);
  res.json({ result });
});

module.exports = router;