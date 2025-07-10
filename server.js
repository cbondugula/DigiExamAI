const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test users
const users = [
  {
    id: 1,
    username: 'admin',
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu', // admin123
    role: 'admin',
    fullName: 'Administrator'
  },
  {
    id: 2,
    username: 'student1',
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu', // admin123
    role: 'student',
    fullName: 'John Doe'
  },
  {
    id: 3,
    username: 'faculty1',
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu', // admin123
    role: 'faculty',
    fullName: 'Dr. Jane Smith'
  }
];

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    message: 'Digital Examination Platform API is running'
  });
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password required' });
    }
    
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    
    res.json({
      success: true,
      token: 'jwt-token-' + Date.now(),
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        fullName: user.fullName
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Serve static files
const staticDir = path.join(__dirname, 'client', 'dist');
console.log('Serving static files from:', staticDir);
app.use(express.static(staticDir));

// Handle React routing
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  
  const indexPath = path.join(staticDir, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      console.error('Error serving index.html:', err);
      res.status(500).send('Error loading application');
    }
  });
});

// Start server with explicit host binding for Replit
const server = app.listen(PORT, () => {
  console.log('===========================================');
  console.log('  Digital Examination Platform');
  console.log('===========================================');
  console.log(`  Server: http://localhost:${PORT}`);
  console.log(`  API: http://localhost:${PORT}/api`);
  console.log('===========================================');
  console.log('  Test Accounts:');
  console.log('  admin/admin123');
  console.log('  student1/admin123'); 
  console.log('  faculty1/admin123');
  console.log('===========================================');
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

process.on('SIGINT', () => {
  console.log('Shutting down server...');
  server.close(() => {
    process.exit(0);
  });
});

process.on('SIGTERM', () => {
  console.log('Shutting down server...');
  server.close(() => {
    process.exit(0);
  });
});