// backend/routes/history.js
const express = require('express');
const router = express.Router();
const QuizHistory = require('../models/QuizHistory');

// ✅ Save a quiz result
router.post('/', async (req, res) => {
  try {
    const { learnerEmail, quizTitle, score, total } = req.body;
    const percentage = ((score / total) * 100).toFixed(2);

    const entry = new QuizHistory({ learnerEmail, quizTitle, score, total, percentage });
    await entry.save();

    res.status(201).json({ message: 'Quiz history saved', entry });
  } catch (err) {
    console.error('❌ Error saving quiz history:', err);
    res.status(500).json({ message: 'Failed to save quiz history' });
  }
});

// ✅ Fetch learner’s quiz history
router.get('/:email', async (req, res) => {
  try {
    const { email } = req.params;
    const history = await QuizHistory.find({ learnerEmail: email }).sort({ date: -1 });
    res.json(history);
  } catch (err) {
    console.error('❌ Error fetching quiz history:', err);
    res.status(500).json({ message: 'Failed to fetch quiz history' });
  }
});

module.exports = router;
