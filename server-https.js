const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

console.log('Starting HTTPS-ready server...');

// Trust proxy for Replit's HTTPS handling
app.set('trust proxy', true);

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'client/dist')));

// Test users
const users = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'student1', password: 'admin123', role: 'student' },
  { username: 'faculty1', password: 'admin123', role: 'faculty' }
];

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    https: req.secure || req.headers['x-forwarded-proto'] === 'https',
    protocol: req.headers['x-forwarded-proto'] || req.protocol
  });
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    res.json({
      success: true,
      token: 'jwt-' + Date.now(),
      user: { username: user.username, role: user.role }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// React fallback
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.sendFile(path.join(__dirname, 'client/dist/index.html'));
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`HTTPS URL: https://${process.env.REPLIT_DOMAINS}`);
  console.log('Ready for HTTPS connections!');
});

module.exports = app;