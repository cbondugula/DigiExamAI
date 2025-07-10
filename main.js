const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

console.log('Initializing Digital Examination Platform...');

// Essential middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// CORS for all requests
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

// Test users
const testUsers = [
  { username: 'admin', password: 'admin123', role: 'admin', fullName: 'System Administrator' },
  { username: 'student1', password: 'admin123', role: 'student', fullName: 'John Doe' },
  { username: 'faculty1', password: 'admin123', role: 'faculty', fullName: 'Dr. Jane Smith' }
];

// Core API endpoints
app.get('/api/health', (req, res) => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    message: 'Digital Examination Platform API is operational',
    uptime: process.uptime()
  };
  console.log('Health check:', health.timestamp);
  res.json(health);
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  console.log('Login attempt for:', username);
  
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password required' });
  }
  
  const user = testUsers.find(u => u.username === username && u.password === password);
  
  if (user) {
    const response = {
      success: true,
      token: `jwt-token-${Date.now()}-${user.username}`,
      user: {
        username: user.username,
        role: user.role,
        fullName: user.fullName
      }
    };
    console.log('Login successful for:', username);
    res.json(response);
  } else {
    console.log('Login failed for:', username);
    res.status(401).json({ success: false, message: 'Invalid username or password' });
  }
});

// Dashboard stats
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    totalStudents: 1250,
    activeExams: 8,
    completedExams: 45,
    pendingEvaluations: 12,
    timestamp: new Date().toISOString()
  });
});

// Static file serving
const clientDistPath = path.join(__dirname, 'client', 'dist');
console.log('Static files path:', clientDistPath);

if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath, {
    maxAge: '1d',
    etag: false
  }));
  console.log('Static files configured successfully');
} else {
  console.warn('Client dist directory not found:', clientDistPath);
}

// React app catch-all
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ 
      error: 'API endpoint not found',
      path: req.path,
      availableEndpoints: ['/api/health', '/api/auth/login', '/api/dashboard/stats']
    });
  }
  
  const indexFile = path.join(clientDistPath, 'index.html');
  
  if (fs.existsSync(indexFile)) {
    res.sendFile(indexFile);
  } else {
    res.status(503).html(`
      <html>
        <head><title>Digital Examination Platform</title></head>
        <body style="font-family: Arial; text-align: center; padding: 50px;">
          <h1>Digital Examination Platform</h1>
          <p>React application is being prepared...</p>
          <p>API is running. Test endpoints:</p>
          <ul style="display: inline-block; text-align: left;">
            <li><a href="/api/health">/api/health</a></li>
          </ul>
        </body>
      </html>
    `);
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// Start server with robust error handling
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('\n' + '='.repeat(60));
  console.log('   DIGITAL EXAMINATION PLATFORM - READY');
  console.log('='.repeat(60));
  console.log(`   Server: http://localhost:${PORT}`);
  console.log(`   External: https://${process.env.REPLIT_DOMAINS || 'localhost:3000'}`);
  console.log('='.repeat(60));
  console.log('   Test Accounts:');
  console.log('   • admin/admin123 (Administrator)');
  console.log('   • student1/admin123 (Student)');  
  console.log('   • faculty1/admin123 (Faculty)');
  console.log('='.repeat(60));
  console.log('   Status: ACTIVE AND READY FOR CONNECTIONS');
  console.log('='.repeat(60) + '\n');
  
  // Keep-alive logging
  setInterval(() => {
    console.log(`[${new Date().toISOString()}] Server heartbeat - Active`);
  }, 60000);
});

server.on('error', (err) => {
  console.error('Server startup error:', err);
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use.`);
  }
  process.exit(1);
});

// Graceful shutdown handlers
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  server.close(() => process.exit(0));
});

process.on('SIGTERM', () => {
  console.log('\nShutting down gracefully...');
  server.close(() => process.exit(0));
});

// Keep process alive
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection:', reason);
});

console.log('Main server initialization complete.');