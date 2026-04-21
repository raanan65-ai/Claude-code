const router = require('express').Router();
const { v4: uuidv4 } = require('uuid');
const db = require('../db');
const { authMiddleware } = require('../auth');

router.post('/request', authMiddleware, (req, res) => {
  const { to_user_id, message } = req.body;
  if (to_user_id === req.userId) return res.status(400).json({ error: 'Cannot send request to yourself' });

  const existing = db.prepare(`SELECT id, status FROM friend_requests WHERE (from_user_id=? AND to_user_id=?) OR (from_user_id=? AND to_user_id=?)`).get(req.userId, to_user_id, to_user_id, req.userId);
  if (existing) return res.status(409).json({ error: 'Request already exists', status: existing.status });

  const isFriend = db.prepare(`SELECT 1 FROM friendships WHERE (user_a_id=? AND user_b_id=?) OR (user_a_id=? AND user_b_id=?)`).get(req.userId, to_user_id, to_user_id, req.userId);
  if (isFriend) return res.status(409).json({ error: 'Already friends' });

  db.prepare(`INSERT INTO friend_requests (id, from_user_id, to_user_id, message) VALUES (?, ?, ?, ?)`).run(uuidv4(), req.userId, to_user_id, message || '');
  res.status(201).json({ success: true });
});

router.post('/respond', authMiddleware, (req, res) => {
  const { request_id, accept } = req.body;
  const request = db.prepare(`SELECT * FROM friend_requests WHERE id = ? AND to_user_id = ? AND status = 'pending'`).get(request_id, req.userId);
  if (!request) return res.status(404).json({ error: 'Request not found' });

  if (accept) {
    db.prepare(`UPDATE friend_requests SET status = 'accepted' WHERE id = ?`).run(request_id);
    db.prepare(`INSERT OR IGNORE INTO friendships (id, user_a_id, user_b_id) VALUES (?, ?, ?)`).run(uuidv4(), request.from_user_id, request.to_user_id);
  } else {
    db.prepare(`UPDATE friend_requests SET status = 'declined' WHERE id = ?`).run(request_id);
  }

  res.json({ success: true });
});

router.get('/requests', authMiddleware, (req, res) => {
  const incoming = db.prepare(`
    SELECT fr.*, u.display_name, u.username, u.city, u.verified
    FROM friend_requests fr JOIN users u ON u.id = fr.from_user_id
    WHERE fr.to_user_id = ? AND fr.status = 'pending'
    ORDER BY fr.created_at DESC
  `).all(req.userId);

  incoming.forEach(r => {
    r.interests = db.prepare(`SELECT i.name, i.icon FROM interests i JOIN user_interests ui ON ui.interest_id = i.id WHERE ui.user_id = ?`).all(r.from_user_id);
  });

  res.json(incoming);
});

router.get('/list', authMiddleware, (req, res) => {
  const friends = db.prepare(`
    SELECT u.id, u.username, u.display_name, u.bio, u.city, u.verified, f.created_at as friends_since
    FROM friendships f
    JOIN users u ON u.id = CASE WHEN f.user_a_id = ? THEN f.user_b_id ELSE f.user_a_id END
    WHERE f.user_a_id = ? OR f.user_b_id = ?
    ORDER BY f.created_at DESC
  `).all(req.userId, req.userId, req.userId);

  friends.forEach(f => {
    f.interests = db.prepare(`SELECT i.name, i.icon FROM interests i JOIN user_interests ui ON ui.interest_id = i.id WHERE ui.user_id = ?`).all(f.id);
    f.activities = db.prepare(`SELECT a.name, a.icon FROM activity_preferences a JOIN user_activities ua ON ua.activity_id = a.id WHERE ua.user_id = ?`).all(f.id);
  });

  res.json(friends);
});

module.exports = router;
