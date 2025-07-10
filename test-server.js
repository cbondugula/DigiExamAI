// Simple Node.js server to test the backend functionality
const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test data
const users = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@university.edu',
    password: 'admin123',
    role: 'admin',
    fullName: 'System Administrator',
    department: 'IT',
    isActive: true,
    verificationStatus: 'verified'
  },
  {
    id: 2,
    username: 'student1',
    email: 'student1@university.edu',
    password: 'student123',
    role: 'student',
    fullName: 'John Doe',
    department: 'Computer Science',
    isActive: true,
    verificationStatus: 'verified'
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

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ 
      success: false, 
      message: 'Invalid credentials' 
    });
  }

  res.json({
    success: true,
    token: 'mock-jwt-token',
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      department: user.department,
      isActive: user.isActive,
      verificationStatus: user.verificationStatus
    }
  });
});

app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    totalUsers: users.length,
    activeExams: 5,
    pendingEvaluations: 12,
    systemAlerts: 2,
    recentActivity: [
      { type: 'exam_created', message: 'New exam created: Mathematics Final', timestamp: new Date() },
      { type: 'user_registered', message: 'New student registered', timestamp: new Date() }
    ]
  });
});

app.get('/api/users', (req, res) => {
  const publicUsers = users.map(({ password, ...user }) => user);
  res.json(publicUsers);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`✓ Test server running on port ${port}`);
  console.log(`✓ Health check: http://localhost:${port}/api/health`);
});