const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy for HTTPS connections through Replit's reverse proxy
app.set('trust proxy', true);

// Force HTTPS redirect
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https' && process.env.REPLIT_DOMAINS) {
    return res.redirect(`https://${req.get('host')}${req.url}`);
  }
  next();
});

// Essential middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Test accounts
const users = [
  { username: 'admin', password: 'admin123', role: 'admin', fullName: 'Administrator' },
  { username: 'student1', password: 'admin123', role: 'student', fullName: 'John Doe' },
  { username: 'faculty1', password: 'admin123', role: 'faculty', fullName: 'Dr. Smith' }
];

// API Routes
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    message: 'Digital Examination Platform is running',
    protocol: req.protocol,
    secure: req.secure
  });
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

// Serve static files from React build
const staticPath = path.join(__dirname, 'client', 'dist');
if (fs.existsSync(staticPath)) {
  app.use(express.static(staticPath));
}

// Catch-all for React Router
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  
  const indexPath = path.join(staticPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.send(`
      <html>
        <head><title>Digital Examination Platform</title></head>
        <body style="font-family: Arial; padding: 50px; text-align: center;">
          <h1>Digital Examination Platform</h1>
          <p>Server is running on HTTPS</p>
          <p>Protocol: ${req.protocol}</p>
          <p>Secure: ${req.secure}</p>
          <p><a href="/api/health">Health Check</a></p>
        </body>
      </html>
    `);
  }
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(50));
  console.log('  DIGITAL EXAMINATION PLATFORM');
  console.log('='.repeat(50));
  console.log(`  HTTP Server: http://localhost:${PORT}`);
  console.log(`  HTTPS URL: https://${process.env.REPLIT_DOMAINS}`);
  console.log('='.repeat(50));
  console.log('  Accounts: admin/admin123, student1/admin123, faculty1/admin123');
  console.log('='.repeat(50));
  console.log('  Server is ready for HTTPS connections!');
  console.log('='.repeat(50));
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

// Keep server alive
setInterval(() => {
  console.log(`[${new Date().toISOString()}] Server heartbeat`);
}, 30000);

process.on('SIGTERM', () => {
  console.log('Received SIGTERM, shutting down gracefully');
  server.close(() => process.exit(0));
});

process.on('SIGINT', () => {
  console.log('Received SIGINT, shutting down gracefully');  
  server.close(() => process.exit(0));
});

console.log('Server initialization complete.');