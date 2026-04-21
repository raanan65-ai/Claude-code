const router = require('express').Router();
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const db = require('../db');
const { signToken, authMiddleware } = require('../auth');

router.post('/register', (req, res) => {
  const { username, email, password, display_name, age, gender, city } = req.body;
  if (!username || !email || !password || !display_name) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const existing = db.prepare(`SELECT id FROM users WHERE email = ? OR username = ?`).get(email, username);
  if (existing) return res.status(409).json({ error: 'Email or username already taken' });

  const id = uuidv4();
  const hash = bcrypt.hashSync(password, 10);
  db.prepare(`INSERT INTO users (id, username, email, password_hash, display_name, age, gender, city) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, username, email, hash, display_name, age || null, gender || null, city || '');

  const token = signToken(id);
  res.status(201).json({ token, userId: id });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare(`SELECT * FROM users WHERE email = ?`).get(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = signToken(user.id);
  res.json({ token, userId: user.id });
});

router.get('/me', authMiddleware, (req, res) => {
  const user = db.prepare(`SELECT id, username, email, display_name, bio, age, gender, avatar_url, city, latitude, longitude, verified, created_at FROM users WHERE id = ?`).get(req.userId);
  if (!user) return res.status(404).json({ error: 'User not found' });

  user.interests = db.prepare(`
    SELECT i.id, i.name, i.category, i.icon FROM interests i
    JOIN user_interests ui ON ui.interest_id = i.id WHERE ui.user_id = ?
  `).all(req.userId);

  user.activities = db.prepare(`
    SELECT a.id, a.name, a.category, a.icon FROM activity_preferences a
    JOIN user_activities ua ON ua.activity_id = a.id WHERE ua.user_id = ?
  `).all(req.userId);

  res.json(user);
});

module.exports = router;
