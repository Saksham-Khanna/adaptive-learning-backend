const Item = require('../models/Item');

const buildQuiz = async ({ topic, difficulty, count = 5, excludeIds = [] }) => {
  try {
    const query = {
      'tags.topic': topic,
      'tags.difficulty': { $lte: difficulty },
      _id: { $nin: excludeIds }, // avoid repeats
    };

    const items = await Item.aggregate([
      { $match: query },
      { $sample: { size: count } } // randomize selection
    ]);

    return items;
  } catch (err) {
    console.error('Quiz build error:', err.message);
    return [];
  }
};

module.exports = buildQuiz;
