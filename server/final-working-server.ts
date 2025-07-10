import express from 'express';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API endpoints
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    message: 'Digital Examination Platform is running'
  });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  // Simple authentication
  if ((username === 'admin' || username === 'student1' || username === 'faculty1') && password === 'admin123') {
    res.json({
      success: true,
      token: 'test-jwt-token',
      user: { 
        username, 
        role: username === 'admin' ? 'admin' : username.includes('student') ? 'student' : 'faculty',
        fullName: username === 'admin' ? 'Administrator' : username === 'student1' ? 'John Doe' : 'Dr. Smith'
      }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Serve React app
const staticDir = path.join(__dirname, '../client/dist');
app.use(express.static(staticDir));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(staticDir, 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Login: admin/admin123, student1/admin123, faculty1/admin123');
});

export default app;