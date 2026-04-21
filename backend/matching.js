const db = require('./db');

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function scoreMatch(currentUser, candidate) {
  const currentInterests = new Set(
    db.prepare(`SELECT interest_id FROM user_interests WHERE user_id = ?`).all(currentUser.id).map(r => r.interest_id)
  );
  const candidateInterests = db.prepare(`SELECT interest_id FROM user_interests WHERE user_id = ?`).all(candidate.id).map(r => r.interest_id);

  const currentActivities = new Set(
    db.prepare(`SELECT activity_id FROM user_activities WHERE user_id = ?`).all(currentUser.id).map(r => r.activity_id)
  );
  const candidateActivities = db.prepare(`SELECT activity_id FROM user_activities WHERE user_id = ?`).all(candidate.id).map(r => r.activity_id);

  const sharedInterests = candidateInterests.filter(id => currentInterests.has(id));
  const sharedActivities = candidateActivities.filter(id => currentActivities.has(id));

  let score = sharedInterests.length * 15 + sharedActivities.length * 20;

  if (currentUser.latitude && candidate.latitude) {
    const dist = haversineKm(currentUser.latitude, currentUser.longitude, candidate.latitude, candidate.longitude);
    if (dist <= 5) score += 30;
    else if (dist <= 15) score += 20;
    else if (dist <= 30) score += 10;
    else if (dist <= 50) score += 5;
  }

  if (candidate.verified) score += 10;

  return { score, sharedInterests: sharedInterests.length, sharedActivities: sharedActivities.length };
}

function getMatches(userId, limit = 20) {
  const currentUser = db.prepare(`SELECT * FROM users WHERE id = ?`).get(userId);
  if (!currentUser) return [];

  // exclude self, existing friends, pending requests
  const friends = db.prepare(`
    SELECT CASE WHEN user_a_id = ? THEN user_b_id ELSE user_a_id END as friend_id
    FROM friendships WHERE user_a_id = ? OR user_b_id = ?
  `).all(userId, userId, userId).map(r => r.friend_id);

  const pendingOut = db.prepare(`SELECT to_user_id FROM friend_requests WHERE from_user_id = ? AND status = 'pending'`).all(userId).map(r => r.to_user_id);
  const pendingIn = db.prepare(`SELECT from_user_id FROM friend_requests WHERE to_user_id = ? AND status = 'pending'`).all(userId).map(r => r.from_user_id);

  const excluded = new Set([userId, ...friends, ...pendingOut, ...pendingIn]);

  const candidates = db.prepare(`SELECT * FROM users WHERE id != ?`).all(userId).filter(u => !excluded.has(u.id));

  return candidates
    .map(c => ({ ...c, ...scoreMatch(currentUser, c) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

module.exports = { getMatches, haversineKm };
