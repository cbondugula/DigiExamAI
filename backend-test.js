const http = require('http');
const url = require('url');
const querystring = require('querystring');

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

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  res.setHeader('Content-Type', 'application/json');

  if (path === '/api/health' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      message: 'Digital Examination Platform API is running'
    }));
  } else if (path === '/api/auth/login' && method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { username, password } = JSON.parse(body);
        const user = users.find(u => u.username === username && u.password === password);
        
        if (!user) {
          res.writeHead(401);
          res.end(JSON.stringify({
            success: false,
            message: 'Invalid credentials'
          }));
          return;
        }

        res.writeHead(200);
        res.end(JSON.stringify({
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
        }));
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ success: false, message: 'Invalid JSON' }));
      }
    });
  } else if (path === '/api/dashboard/stats' && method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      totalUsers: users.length,
      activeExams: 5,
      pendingEvaluations: 12,
      systemAlerts: 2,
      recentActivity: [
        { type: 'exam_created', message: 'New exam created: Mathematics Final', timestamp: new Date() },
        { type: 'user_registered', message: 'New student registered', timestamp: new Date() }
      ]
    }));
  } else if (path === '/api/users' && method === 'GET') {
    const publicUsers = users.map(({ password, ...user }) => user);
    res.writeHead(200);
    res.end(JSON.stringify(publicUsers));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ success: false, message: 'Route not found' }));
  }
});

const PORT = 5000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`✓ Backend API server running on port ${PORT}`);
  console.log(`✓ Health check: http://localhost:${PORT}/api/health`);
  console.log(`✓ Test login: curl -X POST http://localhost:${PORT}/api/auth/login -H "Content-Type: application/json" -d '{"username": "admin", "password": "admin123"}'`);
});