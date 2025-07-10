const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy
app.set('trust proxy', true);

// Force HTTPS
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https' && process.env.REPLIT_DOMAINS) {
    return res.redirect(`https://${req.get('host')}${req.url}`);
  }
  next();
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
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
    message: 'Fresh server running with premium UI'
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

// Serve React build with cache busting
const staticPath = path.join(__dirname, 'client', 'dist');
console.log('Static path:', staticPath);
console.log('Static files exist:', fs.existsSync(staticPath));

if (fs.existsSync(staticPath)) {
  // Disable caching for fresh content
  app.use(express.static(staticPath, {
    maxAge: 0,
    etag: false,
    lastModified: false
  }));
  console.log('Static files served from:', staticPath);
} else {
  console.log('WARNING: Static files not found!');
}

// Catch-all for React Router
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  
  const indexPath = path.join(staticPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    // Read fresh content every time
    const content = fs.readFileSync(indexPath, 'utf8');
    res.set({
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });
    res.send(content);
    console.log('Served fresh index.html, length:', content.length);
  } else {
    res.status(500).json({ error: 'React build not found at: ' + indexPath });
  }
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(60));
  console.log('  FRESH PREMIUM EXAMINATION PLATFORM');
  console.log('='.repeat(60));
  console.log(`  Local: http://localhost:${PORT}`);
  console.log(`  HTTPS: https://${process.env.REPLIT_DOMAINS}`);
  console.log('='.repeat(60));
  console.log('  Test: admin/admin123, student1/admin123, faculty1/admin123');
  console.log('='.repeat(60));
});