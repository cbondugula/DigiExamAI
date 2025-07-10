const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('client/dist', {
  maxAge: 0,
  etag: false,
  setHeaders: (res, path) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  }
}));

// Test users
const users = [
  { username: 'admin', password: 'admin123', role: 'admin', fullName: 'Administrator' },
  { username: 'student1', password: 'admin123', role: 'student', fullName: 'Student User' },
  { username: 'faculty1', password: 'admin123', role: 'faculty', fullName: 'Faculty Member' }
];

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', message: 'MediExam Pro Server Running' });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    res.json({
      success: true,
      token: `jwt-${Date.now()}-${user.username}`,
      user: { username: user.username, role: user.role, fullName: user.fullName }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Serve React app for all non-API routes
app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'client', 'dist', 'index.html');
  
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(500).send('React app not built');
  }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🩺 MediExam Pro running on port ${PORT}`);
  console.log(`🌐 Access: https://${process.env.REPLIT_DOMAINS || 'localhost:' + PORT}`);
});