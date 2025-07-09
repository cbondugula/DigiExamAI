import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'Digital Examination Platform API is running'
  });
});

app.get('/api/dashboard', (req, res) => {
  res.json({
    message: 'Welcome to Digital Examination Platform',
    features: [
      'AI-powered examination management',
      'Role-based access control',
      'Real-time proctoring',
      'National ID verification integration',
      'Comprehensive analytics'
    ]
  });
});

// Sample login endpoint
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  // Simple mock authentication
  if (username && password) {
    res.json({
      success: true,
      user: {
        id: 1,
        username,
        role: 'student',
        fullName: 'Sample User'
      },
      token: 'sample-jwt-token'
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Username and password required'
    });
  }
});

// Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Digital Examination Platform API running on port ${port}`);
  console.log(`📋 API endpoints available at http://localhost:${port}/api`);
  console.log(`💚 Health check: http://localhost:${port}/api/health`);
});

export default app;