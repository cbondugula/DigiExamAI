const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

console.log('🚀 Digital Examination Platform - Keep Alive Server');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test accounts
const users = [
  { username: 'admin', password: 'admin123', role: 'admin', fullName: 'Administrator' },
  { username: 'student1', password: 'admin123', role: 'student', fullName: 'John Doe' },
  { username: 'faculty1', password: 'admin123', role: 'faculty', fullName: 'Dr. Smith' }
];

// API Routes
app.get('/api/health', (req, res) => {
  console.log('Health check at:', new Date().toISOString());
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    message: 'Digital Examination Platform is running'
  });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  console.log('Login attempt:', username);
  
  const user = users.find(u => u.username === username && password === 'admin123');
  if (user) {
    res.json({
      success: true,
      token: 'jwt-' + Date.now(),
      user: { username: user.username, role: user.role, fullName: user.fullName }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Serve static files
const staticDir = path.join(__dirname, 'client', 'dist');
app.use(express.static(staticDir));

// React app fallback
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API not found' });
  }
  res.sendFile(path.join(staticDir, 'index.html'));
});

// Start server
const server = app.listen(PORT, () => {
  console.log('✅ Server started successfully');
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`🌐 External: https://${process.env.REPLIT_DOMAINS}`);
  console.log('🔐 Login: admin/admin123, student1/admin123, faculty1/admin123');
  
  // Keep-alive mechanism
  setInterval(() => {
    console.log('⚡ Keep-alive ping:', new Date().toISOString());
  }, 30000);
});

server.on('error', (err) => {
  console.error('❌ Server error:', err);
});

// Prevent process exit
process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err);
});

console.log('Server initialization complete');