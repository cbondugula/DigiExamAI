const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');

console.log('Starting Digital Examination Platform...');

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy for Replit environment
app.set('trust proxy', 1);

// Basic middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// CORS headers for all requests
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

// Test users with hashed passwords
const users = [
  {
    id: 1,
    username: 'admin',
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu', // admin123
    role: 'admin',
    fullName: 'System Administrator',
    email: 'admin@university.edu'
  },
  {
    id: 2,
    username: 'student1',
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu', // admin123
    role: 'student',
    fullName: 'John Doe',
    email: 'student1@university.edu'
  },
  {
    id: 3,
    username: 'faculty1',
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu', // admin123
    role: 'faculty',
    fullName: 'Dr. Jane Smith',
    email: 'faculty1@university.edu'
  }
];

// API Routes
app.get('/api/health', (req, res) => {
  console.log('Health check requested');
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    message: 'Digital Examination Platform API is running',
    version: '1.0.0'
  });
});

app.post('/api/auth/login', async (req, res) => {
  try {
    console.log('Login attempt:', req.body.username);
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Username and password are required' 
      });
    }
    
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    console.log('Login successful for:', username);
    res.json({
      success: true,
      token: 'jwt-token-' + Date.now() + '-' + user.id,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        fullName: user.fullName,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
});

// Dashboard stats endpoints
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    totalStudents: 1250,
    activeExams: 8,
    completedExams: 45,
    pendingEvaluations: 12
  });
});

// Serve React application
const staticDir = path.resolve(__dirname, 'client', 'dist');
console.log('Static files directory:', staticDir);

// Serve static assets
app.use('/assets', express.static(path.join(staticDir, 'assets'), {
  maxAge: '1d',
  etag: false
}));

// Serve other static files
app.use(express.static(staticDir, {
  index: false,
  fallthrough: true
}));

// Catch-all handler for React Router
app.get('*', (req, res) => {
  // Skip API routes
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ 
      error: 'API endpoint not found',
      path: req.path 
    });
  }
  
  console.log('Serving React app for path:', req.path);
  const indexPath = path.join(staticDir, 'index.html');
  
  res.sendFile(indexPath, (err) => {
    if (err) {
      console.error('Error serving React app:', err);
      res.status(500).json({ 
        error: 'Failed to load application',
        message: err.message 
      });
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Start the server
try {
  const server = app.listen(PORT, () => {
    console.log('\n' + '='.repeat(50));
    console.log('   DIGITAL EXAMINATION PLATFORM');
    console.log('='.repeat(50));
    console.log(`   Status: RUNNING`);
    console.log(`   Port: ${PORT}`);
    console.log(`   URL: http://localhost:${PORT}`);
    console.log(`   API: http://localhost:${PORT}/api`);
    console.log('='.repeat(50));
    console.log('   TEST ACCOUNTS:');
    console.log('   admin/admin123 (Administrator)');
    console.log('   student1/admin123 (Student)');
    console.log('   faculty1/admin123 (Faculty)');
    console.log('='.repeat(50));
    console.log('   Ready for connections!');
    console.log('='.repeat(50) + '\n');
  });

  server.on('error', (err) => {
    console.error('Server failed to start:', err);
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Please use a different port.`);
    }
    process.exit(1);
  });

  // Graceful shutdown
  const gracefulShutdown = (signal) => {
    console.log(`\nReceived ${signal}. Shutting down gracefully...`);
    server.close(() => {
      console.log('Server closed. Goodbye!');
      process.exit(0);
    });
  };

  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

  // Keep process alive
  process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  });

} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1);
}