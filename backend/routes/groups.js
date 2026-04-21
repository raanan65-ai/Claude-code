const router = require('express').Router();
const { v4: uuidv4 } = require('uuid');
const db = require('../db');
const { authMiddleware } = require('../auth');

function enrichGroup(g, userId) {
  g.participants = db.prepare(`
    SELECT u.id, u.username, u.display_name, u.city, gp.joined_at
    FROM group_participants gp JOIN users u ON u.id = gp.user_id
    WHERE gp.group_id = ?
  `).all(g.id);
  g.activity = g.activity_id ? db.prepare(`SELECT * FROM activity_preferences WHERE id = ?`).get(g.activity_id) : null;
  g.participantCount = g.participants.length;
  g.isJoined = g.participants.some(p => p.id === userId);
  return g;
}

router.get('/', authMiddleware, (req, res) => {
  const groups = db.prepare(`
    SELECT ga.*, u.display_name as creator_name
    FROM group_activities ga JOIN users u ON u.id = ga.creator_id
    ORDER BY ga.scheduled_at ASC
  `).all();
  res.json(groups.map(g => enrichGroup(g, req.userId)));
});

router.post('/', authMiddleware, (req, res) => {
  const { title, description, activity_id, location, latitude, longitude, scheduled_at, max_participants } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });

  const id = uuidv4();
  db.prepare(`INSERT INTO group_activities (id, creator_id, title, description, activity_id, location, latitude, longitude, scheduled_at, max_participants) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
    .run(id, req.userId, title, description || '', activity_id || null, location || '', latitude || null, longitude || null, scheduled_at || null, max_participants || 10);

  db.prepare(`INSERT INTO group_participants (group_id, user_id) VALUES (?, ?)`).run(id, req.userId);

  const group = db.prepare(`SELECT ga.*, u.display_name as creator_name FROM group_activities ga JOIN users u ON u.id = ga.creator_id WHERE ga.id = ?`).get(id);
  res.status(201).json(enrichGroup(group, req.userId));
});

router.post('/:id/join', authMiddleware, (req, res) => {
  const group = db.prepare(`SELECT * FROM group_activities WHERE id = ?`).get(req.params.id);
  if (!group) return res.status(404).json({ error: 'Group not found' });

  const count = db.prepare(`SELECT COUNT(*) as c FROM group_participants WHERE group_id = ?`).get(req.params.id).c;
  if (count >= group.max_participants) return res.status(409).json({ error: 'Group is full' });

  db.prepare(`INSERT OR IGNORE INTO group_participants (group_id, user_id) VALUES (?, ?)`).run(req.params.id, req.userId);
  res.json({ success: true });
});

router.post('/:id/leave', authMiddleware, (req, res) => {
  db.prepare(`DELETE FROM group_participants WHERE group_id = ? AND user_id = ?`).run(req.params.id, req.userId);
  res.json({ success: true });
});

module.exports = router;
