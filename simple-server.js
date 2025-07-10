const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', message: 'Server is running' });
});

// Simple login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  if ((username === 'admin' || username === 'student1' || username === 'faculty1') && password === 'admin123') {
    res.json({
      success: true,
      token: 'test-token',
      user: { username, role: username === 'admin' ? 'admin' : 'student' }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Serve static files
app.use(express.static(path.join(__dirname, 'client/dist')));

// Serve React app
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.sendFile(path.join(__dirname, 'client/dist/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});