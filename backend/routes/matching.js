const router = require('express').Router();
const { authMiddleware } = require('../auth');
const { getMatches } = require('../matching');
const db = require('../db');

router.get('/', authMiddleware, (req, res) => {
  const matches = getMatches(req.userId);

  const enriched = matches.map(m => ({
    id: m.id,
    username: m.username,
    display_name: m.display_name,
    bio: m.bio,
    age: m.age,
    gender: m.gender,
    city: m.city,
    verified: !!m.verified,
    score: m.score,
    sharedInterests: m.sharedInterests,
    sharedActivities: m.sharedActivities,
    interests: db.prepare(`
      SELECT i.id, i.name, i.category, i.icon FROM interests i
      JOIN user_interests ui ON ui.interest_id = i.id WHERE ui.user_id = ?
    `).all(m.id),
    activities: db.prepare(`
      SELECT a.id, a.name, a.category, a.icon FROM activity_preferences a
      JOIN user_activities ua ON ua.activity_id = a.id WHERE ua.user_id = ?
    `).all(m.id),
  }));

  res.json(enriched);
});

router.get('/interests', authMiddleware, (req, res) => {
  const interests = db.prepare(`SELECT * FROM interests ORDER BY category, name`).all();
  res.json(interests);
});

router.get('/activities', authMiddleware, (req, res) => {
  const activities = db.prepare(`SELECT * FROM activity_preferences ORDER BY category, name`).all();
  res.json(activities);
});

module.exports = router;
