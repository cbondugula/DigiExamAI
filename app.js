const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Trust proxy for HTTPS (important for Replit)
app.set('trust proxy', true);

// Essential middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Force HTTPS redirect
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https' && process.env.REPLIT_DOMAINS) {
    return res.redirect(`https://${req.get('host')}${req.url}`);
  }
  next();
});

// Test users for authentication
const users = [
  { username: 'admin', password: 'admin123', role: 'admin', fullName: 'Administrator' },
  { username: 'student1', password: 'admin123', role: 'student', fullName: 'John Doe' },
  { username: 'faculty1', password: 'admin123', role: 'faculty', fullName: 'Dr. Smith' }
];

// API routes
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    message: 'Digital Examination Platform API',
    secure: req.secure,
    protocol: req.protocol,
    forwarded_proto: req.get('x-forwarded-proto')
  });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password required' });
  }
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    res.json({
      success: true,
      token: `jwt-${Date.now()}-${user.username}`,
      user: {
        username: user.username,
        role: user.role,
        fullName: user.fullName
      }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    totalStudents: 1250,
    activeExams: 8,
    completedExams: 45,
    pendingEvaluations: 12
  });
});

// Serve static files
const staticDir = path.join(__dirname, 'client', 'dist');
app.use(express.static(staticDir));

// React app catch-all
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  
  const indexPath = path.join(staticDir, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.send(`
        <html>
          <head><title>Digital Examination Platform</title></head>
          <body style="font-family: Arial; padding: 40px; text-align: center;">
            <h1>🎓 Digital Examination Platform</h1>
            <p>Server is running with HTTPS support!</p>
            <p><strong>Protocol:</strong> ${req.get('x-forwarded-proto') || req.protocol}</p>
            <p><strong>Secure:</strong> ${req.secure ? 'Yes' : 'No'}</p>
            <hr>
            <h3>Test the API:</h3>
            <p><a href="/api/health" target="_blank">Health Check</a></p>
            <hr>
            <h3>Test Accounts:</h3>
            <ul style="display: inline-block; text-align: left;">
              <li>admin / admin123 (Administrator)</li>
              <li>student1 / admin123 (Student)</li>
              <li>faculty1 / admin123 (Faculty)</li>
            </ul>
          </body>
        </html>
      `);
    }
  });
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('===============================================');
  console.log('  🎓 DIGITAL EXAMINATION PLATFORM');
  console.log('===============================================');
  console.log(`  ✅ Server running on port ${PORT}`);
  console.log(`  🔒 HTTPS URL: https://${process.env.REPLIT_DOMAINS}`);
  console.log(`  🌐 Protocol: HTTPS (Replit handles SSL)`);
  console.log('===============================================');
  console.log('  🔑 Test Accounts:');
  console.log('     admin/admin123 (Administrator)');
  console.log('     student1/admin123 (Student)');  
  console.log('     faculty1/admin123 (Faculty)');
  console.log('===============================================');
  console.log('  📡 Ready for HTTPS connections!');
  console.log('===============================================');
});

server.on('error', (err) => {
  console.error('❌ Server error:', err);
});

// Keep server running
setInterval(() => {
  console.log(`[${new Date().toISOString()}] Server heartbeat - HTTPS ready`);
}, 60000);

console.log('🚀 Server initialization complete with HTTPS support');