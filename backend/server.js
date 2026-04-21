const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/public')));
app.use('/onboarding', express.static(path.join(__dirname, '../onboarding/dist')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/matches', require('./routes/matching'));
app.use('/api/friends', require('./routes/friends'));
app.use('/api/groups', require('./routes/groups'));

app.get('/onboarding*', (req, res) => {
  res.sendFile(path.join(__dirname, '../onboarding/dist/index.html'));
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Friendship platform running on http://localhost:${PORT}`));
