const Learner = require('../models/Learner');
const Item = require('../models/Item');

const evaluateRules = async ({ learnerId, topic }) => {
  const learner = await Learner.findById(learnerId);
  if (!learner) return [];

  const masteryScore = learner.mastery.get(topic) || 0;

  // Example rule: if mastery < 0.6, give easier items
  const difficulty = masteryScore < 0.6 ? 2 : 4;

  // Example cooldown: exclude items attempted in last 24h
  const recentAttempts = learner.attempts.filter(attempt => {
    return attempt.timestamp && (Date.now() - new Date(attempt.timestamp)) < 24 * 60 * 60 * 1000;
  });

  const excludeIds = recentAttempts.map(a => a.itemId);

  return { topic, difficulty, excludeIds };
};

module.exports = evaluateRules;
