import express from 'express';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3000;

console.log('🔍 Starting debug server...');
console.log('📁 Current directory:', process.cwd());
console.log('🎯 Target port:', PORT);

// Basic middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log all requests
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.path} from ${req.ip}`);
  next();
});

// Simple health check
app.get('/api/health', (req, res) => {
  console.log('💚 Health check requested');
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    message: 'Debug server is running'
  });
});

// Test login endpoint
app.post('/api/auth/login', (req, res) => {
  console.log('🔐 Login attempt:', req.body);
  const { username, password } = req.body;
  
  if (username === 'admin' && password === 'admin123') {
    res.json({
      success: true,
      token: 'test-token',
      user: { username: 'admin', role: 'admin' }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Serve static files
const buildPath = path.join(__dirname, '../client/dist');
console.log('📂 Static files path:', buildPath);

app.use(express.static(buildPath));

// Catch all for React
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API route not found' });
  }
  
  console.log('⚛️ Serving React app for:', req.path);
  res.sendFile(path.join(buildPath, 'index.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Server error:', err);
  res.status(500).json({ error: 'Server error', message: err.message });
});

console.log('🚀 Attempting to start server on port', PORT);

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('✅ Debug server is running!');
  console.log('📍 Port:', PORT);
  console.log('🌐 URL: http://localhost:' + PORT);
  console.log('🔧 API: http://localhost:' + PORT + '/api/health');
});

server.on('error', (err) => {
  console.error('💥 Server failed to start:', err);
});

process.on('uncaughtException', (err) => {
  console.error('💥 Uncaught exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled rejection at:', promise, 'reason:', reason);
});

console.log('🎬 Server startup script completed');