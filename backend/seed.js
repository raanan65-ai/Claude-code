const db = require('./db');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const interests = [
  { name: 'Hiking', category: 'Outdoors', icon: '🥾' },
  { name: 'Photography', category: 'Creative', icon: '📷' },
  { name: 'Reading', category: 'Lifestyle', icon: '📚' },
  { name: 'Cooking', category: 'Lifestyle', icon: '🍳' },
  { name: 'Gaming', category: 'Tech', icon: '🎮' },
  { name: 'Music', category: 'Creative', icon: '🎵' },
  { name: 'Yoga', category: 'Wellness', icon: '🧘' },
  { name: 'Travel', category: 'Outdoors', icon: '✈️' },
  { name: 'Movies', category: 'Entertainment', icon: '🎬' },
  { name: 'Art', category: 'Creative', icon: '🎨' },
  { name: 'Cycling', category: 'Outdoors', icon: '🚴' },
  { name: 'Coding', category: 'Tech', icon: '💻' },
  { name: 'Dancing', category: 'Creative', icon: '💃' },
  { name: 'Fitness', category: 'Wellness', icon: '💪' },
  { name: 'Board Games', category: 'Entertainment', icon: '♟️' },
  { name: 'Volunteering', category: 'Community', icon: '🤝' },
  { name: 'Podcasts', category: 'Lifestyle', icon: '🎙️' },
  { name: 'Language Learning', category: 'Education', icon: '🌐' },
  { name: 'Running', category: 'Wellness', icon: '🏃' },
  { name: 'Rock Climbing', category: 'Outdoors', icon: '🧗' },
];

const activities = [
  { name: 'Coffee & Chat', category: 'Social', icon: '☕' },
  { name: 'Park Walks', category: 'Outdoors', icon: '🌳' },
  { name: 'Group Hike', category: 'Outdoors', icon: '⛰️' },
  { name: 'Board Game Night', category: 'Entertainment', icon: '🎲' },
  { name: 'Movie Night', category: 'Entertainment', icon: '🍿' },
  { name: 'Cooking Together', category: 'Lifestyle', icon: '👨‍🍳' },
  { name: 'Book Club', category: 'Education', icon: '📖' },
  { name: 'Gym Buddy', category: 'Wellness', icon: '🏋️' },
  { name: 'Study Group', category: 'Education', icon: '📝' },
  { name: 'Cycling Trip', category: 'Outdoors', icon: '🚵' },
  { name: 'Yoga Class', category: 'Wellness', icon: '🧘' },
  { name: 'Art Workshop', category: 'Creative', icon: '🖌️' },
  { name: 'Language Exchange', category: 'Education', icon: '💬' },
  { name: 'Volunteering', category: 'Community', icon: '💛' },
  { name: 'Photography Walk', category: 'Creative', icon: '📸' },
];

const seedUsers = [
  { name: 'Alex Rivera', username: 'alex_r', email: 'alex@example.com', age: 28, gender: 'non-binary', city: 'San Francisco', lat: 37.7749, lng: -122.4194, bio: 'Avid hiker and coffee enthusiast. Looking for people to explore trails and try new cafes with!', interests: [0,1,7,10], activities: [0,1,2,14] },
  { name: 'Jamie Chen', username: 'jamie_c', email: 'jamie@example.com', age: 25, gender: 'female', city: 'San Francisco', lat: 37.7849, lng: -122.4094, bio: 'Bookworm by day, gamer by night. Would love a book club or someone to discuss sci-fi with.', interests: [2,4,8,16], activities: [3,6,4,8] },
  { name: 'Morgan Lee', username: 'morgan_l', email: 'morgan@example.com', age: 31, gender: 'male', city: 'Oakland', lat: 37.8044, lng: -122.2712, bio: 'Musician and foodie. Always up for live music or trying a new restaurant.', interests: [3,5,8,12], activities: [5,0,11] },
  { name: 'Sam Taylor', username: 'sam_t', email: 'sam@example.com', age: 27, gender: 'female', city: 'Berkeley', lat: 37.8716, lng: -122.2727, bio: 'Yoga instructor and runner. Passionate about wellness and community.', interests: [6,13,18,15], activities: [10,7,1,13] },
  { name: 'Jordan Park', username: 'jordan_p', email: 'jordan@example.com', age: 29, gender: 'male', city: 'San Francisco', lat: 37.7649, lng: -122.4294, bio: 'Software dev who loves rock climbing and board games. Looking for adventure buddies!', interests: [11,4,14,19], activities: [3,9,2,7] },
  { name: 'Casey Williams', username: 'casey_w', email: 'casey@example.com', age: 26, gender: 'non-binary', city: 'San Jose', lat: 37.3382, lng: -121.8863, bio: 'Artist and language nerd. Would love an art buddy or language exchange partner.', interests: [9,17,1,12], activities: [11,12,14,0] },
  { name: 'Riley Kim', username: 'riley_k', email: 'riley@example.com', age: 33, gender: 'female', city: 'San Francisco', lat: 37.7799, lng: -122.4150, bio: 'Cyclist and travel lover. Planning trips and always looking for fellow adventurers.', interests: [7,10,0,18], activities: [9,1,2,0] },
  { name: 'Drew Santos', username: 'drew_s', email: 'drew@example.com', age: 24, gender: 'male', city: 'Palo Alto', lat: 37.4419, lng: -122.1430, bio: 'CS student, gamer, and aspiring chef. Looking for study groups and cooking partners.', interests: [11,4,3,2], activities: [8,5,3,0] },
];

db.prepare(`DELETE FROM group_participants`).run();
db.prepare(`DELETE FROM group_activities`).run();
db.prepare(`DELETE FROM friend_requests`).run();
db.prepare(`DELETE FROM friendships`).run();
db.prepare(`DELETE FROM user_activities`).run();
db.prepare(`DELETE FROM user_interests`).run();
db.prepare(`DELETE FROM users`).run();
db.prepare(`DELETE FROM activity_preferences`).run();
db.prepare(`DELETE FROM interests`).run();

const insertInterest = db.prepare(`INSERT INTO interests (name, category, icon) VALUES (?, ?, ?)`);
interests.forEach(i => insertInterest.run(i.name, i.category, i.icon));

const insertActivity = db.prepare(`INSERT INTO activity_preferences (name, category, icon) VALUES (?, ?, ?)`);
activities.forEach(a => insertActivity.run(a.name, a.category, a.icon));

const insertUser = db.prepare(`INSERT INTO users (id, username, email, password_hash, display_name, bio, age, gender, city, latitude, longitude, verified) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
const insertUserInterest = db.prepare(`INSERT INTO user_interests (user_id, interest_id) VALUES (?, ?)`);
const insertUserActivity = db.prepare(`INSERT INTO user_activities (user_id, activity_id) VALUES (?, ?)`);

const hash = bcrypt.hashSync('password123', 10);
const userIds = [];

seedUsers.forEach(u => {
  const id = uuidv4();
  userIds.push(id);
  insertUser.run(id, u.username, u.email, hash, u.name, u.bio, u.age, u.gender, u.city, u.lat, u.lng, 1);
  u.interests.forEach(idx => insertUserInterest.run(id, idx + 1));
  u.activities.forEach(idx => insertUserActivity.run(id, idx + 1));
});

// seed some friend requests
const insertReq = db.prepare(`INSERT INTO friend_requests (id, from_user_id, to_user_id, status, message) VALUES (?, ?, ?, ?, ?)`);
insertReq.run(uuidv4(), userIds[0], userIds[1], 'pending', 'Hey, would love to start a book club!');
insertReq.run(uuidv4(), userIds[2], userIds[0], 'pending', 'Fellow SF person - want to grab coffee?');

// seed a group activity
const insertGroup = db.prepare(`INSERT INTO group_activities (id, creator_id, title, description, activity_id, location, latitude, longitude, scheduled_at, max_participants) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
const groupId = uuidv4();
insertGroup.run(groupId, userIds[0], 'Saturday Morning Hike - Marin Headlands', 'Easy 5-mile loop with great views. All levels welcome!', 3, 'Marin Headlands, CA', 37.8324, -122.4975, '2026-04-26T08:00:00', 8);

const insertParticipant = db.prepare(`INSERT INTO group_participants (group_id, user_id) VALUES (?, ?)`);
insertParticipant.run(groupId, userIds[0]);
insertParticipant.run(groupId, userIds[4]);
insertParticipant.run(groupId, userIds[6]);

console.log('Database seeded successfully.');
