const API = '';

const AVATAR_COLORS = ['#6c63ff','#ff6584','#43c59e','#f6a623','#4a90d9','#7b68ee','#ff8c69','#20b2aa'];

function avatarColor(name) {
  let h = 0;
  for (const c of name || '') h = (h * 31 + c.charCodeAt(0)) & 0xffffffff;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function initials(name) {
  return (name || '?').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

function avatarEl(name, size = '') {
  const el = document.createElement('div');
  el.className = `avatar${size ? ' ' + size : ''}`;
  el.style.background = avatarColor(name);
  el.textContent = initials(name);
  return el;
}

// ── State ──
let token = localStorage.getItem('token');
let currentUserId = localStorage.getItem('userId');
let allInterests = [];
let allActivities = [];
let selectedInterests = new Set();
let selectedActivities = new Set();

// ── API helper ──
async function api(path, opts = {}) {
  const res = await fetch(API + '/api' + path, {
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  if (res.status === 401) { logout(); return; }
  const data = await res.json();
  if (!res.ok) throw data;
  return data;
}

// ── Auth ──
function logout() {
  token = null; currentUserId = null;
  localStorage.removeItem('token'); localStorage.removeItem('userId');
  show('auth-screen'); hide('main-screen');
}

document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    const tab = btn.dataset.tab;
    document.getElementById('login-form').classList.toggle('hidden', tab !== 'login');
    document.getElementById('register-form').classList.toggle('hidden', tab !== 'register');
    clearError();
  });
});

document.getElementById('login-form').addEventListener('submit', async e => {
  e.preventDefault();
  try {
    const data = await api('/auth/login', { method: 'POST', body: { email: e.target[0].value, password: e.target[1].value } });
    token = data.token; currentUserId = data.userId;
    localStorage.setItem('token', token); localStorage.setItem('userId', currentUserId);
    await enterApp();
  } catch (err) { showError(err.error || 'Login failed'); }
});

document.getElementById('register-form').addEventListener('submit', async e => {
  e.preventDefault();
  const [name, username, email, password, age, gender, city] = [...e.target.elements].map(el => el.value);
  try {
    const data = await api('/auth/register', { method: 'POST', body: { display_name: name, username, email, password, age: age ? +age : null, gender: gender || null, city } });
    token = data.token; currentUserId = data.userId;
    localStorage.setItem('token', token); localStorage.setItem('userId', currentUserId);
    await enterApp();
  } catch (err) { showError(err.error || 'Registration failed'); }
});

document.getElementById('logout-btn').addEventListener('click', logout);

// ── Navigation ──
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const page = btn.dataset.page;
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    document.getElementById('page-' + page).classList.remove('hidden');
    if (page === 'discover') loadMatches();
    if (page === 'groups') loadGroups();
    if (page === 'friends') loadFriends();
    if (page === 'profile') loadProfile();
  });
});

// ── App entry ──
async function enterApp() {
  hide('auth-screen'); show('main-screen');
  [allInterests, allActivities] = await Promise.all([api('/matches/interests'), api('/matches/activities')]);
  await loadMatches();
}

// ── Discover ──
async function loadMatches() {
  const grid = document.getElementById('matches-grid');
  grid.innerHTML = '<p style="color:var(--muted);padding:20px">Loading matches...</p>';
  const matches = await api('/matches');
  grid.innerHTML = '';
  if (!matches.length) { grid.innerHTML = '<div class="empty-state"><div class="icon">🔍</div><p>No matches yet. Complete your profile to get matched!</p></div>'; return; }
  matches.forEach(m => grid.appendChild(matchCard(m)));
}

function matchCard(m) {
  const card = document.createElement('div');
  card.className = 'match-card';

  const score = document.createElement('div');
  score.className = 'score-badge';
  score.textContent = `${m.score}% match`;

  const top = document.createElement('div');
  top.className = 'card-top';
  top.appendChild(avatarEl(m.display_name));
  const id = document.createElement('div');
  id.className = 'card-identity';
  id.innerHTML = `<h3>${esc(m.display_name)}${m.verified ? '<span class="verified-dot" title="Verified"></span>' : ''}</h3><div class="loc">📍 ${esc(m.city || 'Unknown location')}</div>`;
  if (m.age) id.innerHTML += `<div class="loc">${m.age} · ${m.gender || ''}</div>`;
  top.appendChild(id);

  const bio = document.createElement('div');
  bio.className = 'card-bio';
  bio.textContent = m.bio || 'No bio yet.';

  const shared = document.createElement('div');
  shared.className = 'shared-row';
  shared.innerHTML = `<strong>${m.sharedInterests}</strong> shared interests · <strong>${m.sharedActivities}</strong> shared activities`;

  const tags = document.createElement('div');
  tags.className = 'tags';
  m.interests.slice(0, 4).forEach(i => { const t = document.createElement('span'); t.className = 'tag'; t.textContent = i.icon + ' ' + i.name; tags.appendChild(t); });

  const actions = document.createElement('div');
  actions.className = 'card-actions';
  const viewBtn = document.createElement('button');
  viewBtn.className = 'btn-ghost btn-sm';
  viewBtn.textContent = 'View Profile';
  viewBtn.onclick = e => { e.stopPropagation(); openUserModal(m.id); };
  const addBtn = document.createElement('button');
  addBtn.className = 'btn-primary btn-sm';
  addBtn.textContent = '+ Add Friend';
  addBtn.onclick = e => { e.stopPropagation(); sendFriendRequest(m.id, addBtn); };
  actions.appendChild(viewBtn);
  actions.appendChild(addBtn);

  card.appendChild(score);
  card.appendChild(top);
  card.appendChild(bio);
  card.appendChild(shared);
  card.appendChild(tags);
  card.appendChild(actions);
  card.onclick = () => openUserModal(m.id);
  return card;
}

async function sendFriendRequest(userId, btn) {
  try {
    await api('/friends/request', { method: 'POST', body: { to_user_id: userId, message: '' } });
    btn.textContent = 'Request Sent';
    btn.disabled = true;
    btn.className = 'btn-ghost btn-sm';
  } catch (err) {
    btn.textContent = err.error || 'Error';
    btn.disabled = true;
  }
}

// ── User detail modal ──
async function openUserModal(userId) {
  const modal = document.getElementById('user-modal');
  const content = document.getElementById('user-modal-content');
  content.innerHTML = '<p style="padding:20px;color:var(--muted)">Loading...</p>';
  modal.classList.remove('hidden');

  const u = await api('/users/' + userId);
  const av = avatarEl(u.display_name);
  av.style.width = '64px'; av.style.height = '64px'; av.style.fontSize = '1.6rem';

  let actionHtml = '';
  if (u.isFriend) {
    actionHtml = `<span class="badge-verified">Friends ✓</span>`;
  } else if (u.friendRequestStatus === 'pending') {
    actionHtml = `<button class="btn-ghost" disabled>Request Pending</button>`;
  } else {
    actionHtml = `<button class="btn-primary" id="modal-add-btn" data-uid="${u.id}">+ Add Friend</button>`;
  }

  content.innerHTML = '';
  const header = document.createElement('div');
  header.className = 'user-modal-header';
  header.appendChild(av);
  header.innerHTML += `<div>
    <h2>${esc(u.display_name)}${u.verified ? ' <span class="badge-verified">Verified</span>' : ''}</h2>
    <div class="loc">@${esc(u.username)} · 📍 ${esc(u.city || 'Unknown')}</div>
    ${u.age ? `<div class="loc">${u.age}${u.gender ? ' · ' + u.gender : ''}</div>` : ''}
    ${u.mutualFriends ? `<div class="loc">👥 ${u.mutualFriends} mutual friend${u.mutualFriends !== 1 ? 's' : ''}</div>` : ''}
  </div>`;
  content.appendChild(header);

  if (u.bio) {
    const bio = document.createElement('p');
    bio.className = 'user-modal-bio';
    bio.textContent = u.bio;
    content.appendChild(bio);
  }

  if (u.interests.length) {
    const sec = document.createElement('div');
    sec.className = 'user-modal-section';
    sec.innerHTML = `<h4>Interests</h4><div class="tags">${u.interests.map(i => `<span class="tag">${i.icon} ${esc(i.name)}</span>`).join('')}</div>`;
    content.appendChild(sec);
  }

  if (u.activities.length) {
    const sec = document.createElement('div');
    sec.className = 'user-modal-section';
    sec.innerHTML = `<h4>Activities</h4><div class="tags">${u.activities.map(a => `<span class="tag activity">${a.icon} ${esc(a.name)}</span>`).join('')}</div>`;
    content.appendChild(sec);
  }

  const acts = document.createElement('div');
  acts.className = 'user-modal-actions';
  acts.innerHTML = actionHtml;
  content.appendChild(acts);

  const addBtn = document.getElementById('modal-add-btn');
  if (addBtn) {
    addBtn.onclick = () => sendFriendRequest(u.id, addBtn);
  }
}

document.getElementById('close-user-modal').onclick = () => document.getElementById('user-modal').classList.add('hidden');
document.getElementById('user-modal').onclick = e => { if (e.target === e.currentTarget) e.currentTarget.classList.add('hidden'); };

// ── Groups ──
async function loadGroups() {
  const list = document.getElementById('groups-list');
  list.innerHTML = '<p style="color:var(--muted);padding:20px">Loading...</p>';
  const groups = await api('/groups');
  list.innerHTML = '';
  if (!groups.length) { list.innerHTML = '<div class="empty-state"><div class="icon">🏕️</div><p>No group activities yet. Create one!</p></div>'; return; }
  groups.forEach(g => list.appendChild(groupCard(g)));
}

function groupCard(g) {
  const card = document.createElement('div');
  card.className = 'group-card';
  const spotsLeft = g.max_participants - g.participantCount;
  const actIcon = g.activity ? g.activity.icon : '🎯';

  card.innerHTML = `
    <h3>${actIcon} ${esc(g.title)}</h3>
    <div class="group-meta">
      ${g.scheduled_at ? `<span>📅 ${new Date(g.scheduled_at).toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' })}</span>` : ''}
      ${g.location ? `<span>📍 ${esc(g.location)}</span>` : ''}
      <span>👤 ${g.participantCount}/${g.max_participants}</span>
    </div>
    ${g.description ? `<p style="font-size:0.88rem;color:var(--muted);margin-bottom:12px;line-height:1.5">${esc(g.description)}</p>` : ''}
    <div style="display:flex;gap:8px;align-items:center">
      <div style="display:flex">
        ${g.participants.slice(0, 4).map(p => `<div class="avatar avatar-sm" style="background:${avatarColor(p.display_name)};margin-right:-8px;border:2px solid #fff">${initials(p.display_name)}</div>`).join('')}
      </div>
      <span class="spots-left">${spotsLeft > 0 ? `${spotsLeft} spot${spotsLeft !== 1 ? 's' : ''} left` : 'Full'}</span>
    </div>
    <div style="margin-top:14px">
      ${g.isJoined
        ? `<button class="btn-ghost btn-sm" onclick="leaveGroup('${g.id}')">Leave</button>`
        : spotsLeft > 0
          ? `<button class="btn-primary btn-sm" onclick="joinGroup('${g.id}')">Join Activity</button>`
          : `<button class="btn-ghost btn-sm" disabled>Full</button>`
      }
    </div>
  `;
  return card;
}

async function joinGroup(id) {
  await api('/groups/' + id + '/join', { method: 'POST' });
  loadGroups();
}

async function leaveGroup(id) {
  await api('/groups/' + id + '/leave', { method: 'POST' });
  loadGroups();
}

// Group creation modal
document.getElementById('new-group-btn').onclick = async () => {
  const sel = document.getElementById('g-activity');
  sel.innerHTML = '<option value="">— Select activity type —</option>';
  allActivities.forEach(a => { const o = document.createElement('option'); o.value = a.id; o.textContent = a.icon + ' ' + a.name; sel.appendChild(o); });
  document.getElementById('group-modal').classList.remove('hidden');
};

document.getElementById('cancel-group').onclick = () => document.getElementById('group-modal').classList.add('hidden');

document.getElementById('group-form').addEventListener('submit', async e => {
  e.preventDefault();
  const title = document.getElementById('g-title').value;
  const description = document.getElementById('g-desc').value;
  const activity_id = document.getElementById('g-activity').value || null;
  const location = document.getElementById('g-location').value;
  const scheduled_at = document.getElementById('g-date').value;
  const max_participants = +document.getElementById('g-max').value;
  try {
    await api('/groups', { method: 'POST', body: { title, description, activity_id, location, scheduled_at, max_participants } });
    document.getElementById('group-modal').classList.add('hidden');
    e.target.reset();
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.page === 'groups'));
    loadGroups();
  } catch (err) { alert(err.error || 'Failed to create group'); }
});

// ── Friends ──
async function loadFriends() {
  const [requests, friends] = await Promise.all([api('/friends/requests'), api('/friends/list')]);

  const reqCount = document.getElementById('req-count');
  if (requests.length) { reqCount.textContent = requests.length; reqCount.classList.remove('hidden'); }
  else { reqCount.classList.add('hidden'); }

  const reqList = document.getElementById('requests-list');
  reqList.innerHTML = '';
  if (!requests.length) { reqList.innerHTML = '<p style="color:var(--muted);font-size:0.88rem">No pending requests</p>'; }
  requests.forEach(r => reqList.appendChild(requestCard(r)));

  const friendsList = document.getElementById('friends-list');
  friendsList.innerHTML = '';
  if (!friends.length) { friendsList.innerHTML = '<div class="empty-state"><div class="icon">👋</div><p>No friends yet. Start matching!</p></div>'; return; }
  friends.forEach(f => friendsList.appendChild(friendCard(f)));
}

function requestCard(r) {
  const card = document.createElement('div');
  card.className = 'request-card';
  const av = avatarEl(r.display_name, 'avatar-sm');
  card.innerHTML = `
    <div class="top"></div>
    ${r.message ? `<p class="msg">"${esc(r.message)}"</p>` : ''}
    <div class="tags">${r.interests.slice(0, 3).map(i => `<span class="tag">${i.icon} ${esc(i.name)}</span>`).join('')}</div>
    <div class="actions" style="margin-top:10px">
      <button class="btn-success btn-sm" data-id="${r.id}" data-action="accept">Accept</button>
      <button class="btn-danger btn-sm" data-id="${r.id}" data-action="decline">Decline</button>
    </div>
  `;
  const top = card.querySelector('.top');
  top.appendChild(av);
  top.innerHTML += `<div><strong>${esc(r.display_name)}</strong>${r.verified ? '<span class="verified-dot"></span>' : ''}<p style="font-size:0.82rem;color:var(--muted)">📍 ${esc(r.city || '')}</p></div>`;

  card.querySelectorAll('button[data-action]').forEach(btn => {
    btn.onclick = async () => {
      await api('/friends/respond', { method: 'POST', body: { request_id: r.id, accept: btn.dataset.action === 'accept' } });
      loadFriends();
    };
  });
  return card;
}

function friendCard(f) {
  const card = document.createElement('div');
  card.className = 'friend-card';
  card.appendChild(avatarEl(f.display_name));
  const info = document.createElement('div');
  info.className = 'info';
  info.innerHTML = `<h4>${esc(f.display_name)}${f.verified ? '<span class="verified-dot"></span>' : ''}</h4><p>📍 ${esc(f.city || 'Unknown')}</p>`;
  if (f.interests.length) {
    const tags = document.createElement('div');
    tags.className = 'tags';
    f.interests.slice(0, 3).forEach(i => { const t = document.createElement('span'); t.className = 'tag'; t.textContent = i.icon + ' ' + i.name; tags.appendChild(t); });
    info.appendChild(tags);
  }
  card.appendChild(info);
  return card;
}

// ── Profile ──
async function loadProfile() {
  const user = await api('/auth/me');
  document.getElementById('profile-name').textContent = user.display_name;
  document.getElementById('profile-username').textContent = '@' + user.username;
  document.getElementById('profile-location').textContent = user.city ? '📍 ' + user.city : '';
  document.getElementById('profile-bio').value = user.bio || '';
  const av = document.getElementById('profile-avatar');
  av.style.background = avatarColor(user.display_name);
  av.textContent = initials(user.display_name);
  if (user.verified) document.getElementById('profile-verified').classList.remove('hidden');

  selectedInterests = new Set(user.interests.map(i => i.id));
  selectedActivities = new Set(user.activities.map(a => a.id));
  renderInterestToggles();
  renderActivityToggles();
}

function renderInterestToggles() {
  const grid = document.getElementById('interests-grid');
  grid.innerHTML = '';
  allInterests.forEach(i => {
    const btn = document.createElement('button');
    btn.className = 'tag-toggle' + (selectedInterests.has(i.id) ? ' selected' : '');
    btn.textContent = i.icon + ' ' + i.name;
    btn.onclick = () => { selectedInterests.has(i.id) ? selectedInterests.delete(i.id) : selectedInterests.add(i.id); btn.classList.toggle('selected'); };
    grid.appendChild(btn);
  });
}

function renderActivityToggles() {
  const grid = document.getElementById('activities-grid');
  grid.innerHTML = '';
  allActivities.forEach(a => {
    const btn = document.createElement('button');
    btn.className = 'tag-toggle activity-toggle' + (selectedActivities.has(a.id) ? ' selected' : '');
    btn.textContent = a.icon + ' ' + a.name;
    btn.onclick = () => { selectedActivities.has(a.id) ? selectedActivities.delete(a.id) : selectedActivities.add(a.id); btn.classList.toggle('selected'); };
    grid.appendChild(btn);
  });
}

document.getElementById('save-profile').onclick = async () => {
  const bio = document.getElementById('profile-bio').value;
  try {
    await api('/users/profile', { method: 'PUT', body: { bio, interests: [...selectedInterests], activities: [...selectedActivities] } });
    const msg = document.getElementById('profile-msg');
    msg.classList.remove('hidden');
    setTimeout(() => msg.classList.add('hidden'), 2500);
  } catch { alert('Failed to save profile'); }
};

// ── Helpers ──
function show(id) { document.getElementById(id).classList.remove('hidden'); }
function hide(id) { document.getElementById(id).classList.add('hidden'); }
function esc(str) { const d = document.createElement('div'); d.textContent = str || ''; return d.innerHTML; }
function showError(msg) { const el = document.getElementById('auth-error'); el.textContent = msg; el.classList.remove('hidden'); }
function clearError() { document.getElementById('auth-error').classList.add('hidden'); }

// ── Boot ──
if (token && currentUserId) {
  enterApp().catch(() => logout());
}
