const router = require('express').Router();
const db = require('../db');
const { authMiddleware } = require('../auth');

router.put('/profile', authMiddleware, (req, res) => {
  const { display_name, bio, age, gender, city, latitude, longitude } = req.body;
  db.prepare(`UPDATE users SET display_name=?, bio=?, age=?, gender=?, city=?, latitude=?, longitude=? WHERE id=?`)
    .run(display_name, bio, age, gender, city, latitude, longitude, req.userId);

  if (req.body.interests) {
    db.prepare(`DELETE FROM user_interests WHERE user_id = ?`).run(req.userId);
    const ins = db.prepare(`INSERT OR IGNORE INTO user_interests (user_id, interest_id) VALUES (?, ?)`);
    req.body.interests.forEach(id => ins.run(req.userId, id));
  }
  if (req.body.activities) {
    db.prepare(`DELETE FROM user_activities WHERE user_id = ?`).run(req.userId);
    const ins = db.prepare(`INSERT OR IGNORE INTO user_activities (user_id, activity_id) VALUES (?, ?)`);
    req.body.activities.forEach(id => ins.run(req.userId, id));
  }

  res.json({ success: true });
});

router.get('/:id', authMiddleware, (req, res) => {
  const user = db.prepare(`SELECT id, username, display_name, bio, age, gender, avatar_url, city, verified, created_at FROM users WHERE id = ?`).get(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  user.interests = db.prepare(`
    SELECT i.id, i.name, i.category, i.icon FROM interests i
    JOIN user_interests ui ON ui.interest_id = i.id WHERE ui.user_id = ?
  `).all(req.params.id);

  user.activities = db.prepare(`
    SELECT a.id, a.name, a.category, a.icon FROM activity_preferences a
    JOIN user_activities ua ON ua.activity_id = a.id WHERE ua.user_id = ?
  `).all(req.params.id);

  const mutualFriends = db.prepare(`
    SELECT COUNT(*) as count FROM friendships f1
    JOIN friendships f2 ON (
      (f1.user_a_id = ? OR f1.user_b_id = ?) AND
      (f2.user_a_id = ? OR f2.user_b_id = ?) AND
      (CASE WHEN f1.user_a_id = ? THEN f1.user_b_id ELSE f1.user_a_id END) =
      (CASE WHEN f2.user_a_id = ? THEN f2.user_b_id ELSE f2.user_a_id END)
    )
  `).get(req.userId, req.userId, req.params.id, req.params.id, req.userId, req.params.id);

  user.mutualFriends = mutualFriends.count;

  const reqStatus = db.prepare(`SELECT status FROM friend_requests WHERE (from_user_id=? AND to_user_id=?) OR (from_user_id=? AND to_user_id=?)`).get(req.userId, req.params.id, req.params.id, req.userId);
  user.friendRequestStatus = reqStatus ? reqStatus.status : null;

  const isFriend = db.prepare(`SELECT 1 FROM friendships WHERE (user_a_id=? AND user_b_id=?) OR (user_a_id=? AND user_b_id=?)`).get(req.userId, req.params.id, req.params.id, req.userId);
  user.isFriend = !!isFriend;

  res.json(user);
});

module.exports = router;
