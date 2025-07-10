const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Trust proxy and force HTTPS
app.set('trust proxy', true);
app.use((req, res, next) => {
  if (req.header('x-forwarded-proto') !== 'https' && process.env.REPLIT_DOMAINS) {
    return res.redirect(`https://${req.get('host')}${req.url}`);
  }
  next();
});

// Parse JSON
app.use(express.json());

// Test users
const users = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin', fullName: 'Administrator', email: 'admin@university.edu' },
  { id: 2, username: 'student1', password: 'admin123', role: 'student', fullName: 'John Doe', email: 'john@university.edu' },
  { id: 3, username: 'faculty1', password: 'admin123', role: 'faculty', fullName: 'Dr. Smith', email: 'smith@university.edu' }
];

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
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

app.post('/api/auth/register', (req, res) => {
  const { fullName, username, email, password, role, department } = req.body;
  
  if (!fullName || !username || !email || !password || !role) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }
  
  if (users.find(u => u.username === username)) {
    return res.status(409).json({ success: false, message: 'Username already exists' });
  }
  
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ success: false, message: 'Email already exists' });
  }
  
  const newUser = {
    id: users.length + 1,
    fullName, username, email, password, role,
    department: department || null,
    isActive: true, verificationStatus: 'pending'
  };
  
  users.push(newUser);
  
  res.json({
    success: true,
    message: 'Account created successfully',
    token: `jwt-${Date.now()}-${newUser.username}`,
    user: { id: newUser.id, username: newUser.username, fullName: newUser.fullName, email: newUser.email, role: newUser.role }
  });
});

// Dashboard API
app.get('/api/dashboard', (req, res) => {
  const stats = {
    totalStudents: 1250,
    activeExams: 8,
    upcomingExams: 12,
    completedExams: 45
  };
  
  const recentExams = [
    { id: 1, name: 'Mathematics Mid-term', date: '2025-07-15', status: 'upcoming', participants: 120 },
    { id: 2, name: 'Physics Final', date: '2025-07-10', status: 'active', participants: 85 },
    { id: 3, name: 'Chemistry Quiz', date: '2025-07-08', status: 'completed', participants: 95 }
  ];
  
  const recentResults = [
    { id: 1, student: 'John Doe', exam: 'Mathematics', score: 95, grade: 'A+' },
    { id: 2, student: 'Jane Smith', exam: 'Physics', score: 88, grade: 'A' },
    { id: 3, student: 'Mike Johnson', exam: 'Chemistry', score: 92, grade: 'A' }
  ];
  
  res.json({
    stats,
    recentExams,
    recentResults,
    notifications: [
      { id: 1, message: 'New exam scheduled for Mathematics', type: 'info', time: '2 hours ago' },
      { id: 2, message: 'Physics exam results available', type: 'success', time: '1 day ago' },
      { id: 3, message: 'System maintenance scheduled', type: 'warning', time: '3 days ago' }
    ]
  });
});

// Additional API endpoints
app.get('/api/users', (req, res) => {
  res.json({
    users: users.map(u => ({ id: u.id, username: u.username, fullName: u.fullName, role: u.role, email: u.email }))
  });
});

app.get('/api/exams', (req, res) => {
  const exams = [
    { id: 1, name: 'Mathematics Mid-term', subject: 'Mathematics', date: '2025-07-15', duration: 120, status: 'upcoming' },
    { id: 2, name: 'Physics Final', subject: 'Physics', date: '2025-07-10', duration: 180, status: 'active' },
    { id: 3, name: 'Chemistry Quiz', subject: 'Chemistry', date: '2025-07-08', duration: 60, status: 'completed' }
  ];
  res.json({ exams });
});

app.get('/api/results', (req, res) => {
  const results = [
    { id: 1, studentName: 'John Doe', examName: 'Mathematics Mid-term', score: 95, grade: 'A+', date: '2025-07-01' },
    { id: 2, studentName: 'Jane Smith', examName: 'Physics Final', score: 88, grade: 'A', date: '2025-07-02' },
    { id: 3, studentName: 'Mike Johnson', examName: 'Chemistry Quiz', score: 92, grade: 'A', date: '2025-07-03' }
  ];
  res.json({ results });
});

// Serve React build
const buildPath = path.join(__dirname, 'client', 'dist');
app.use(express.static(buildPath));

// Catch all handler: send back React's index.html file
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(buildPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`
🎓 Digital Examination Platform
✅ Server running on port ${PORT}
🔒 HTTPS URL: https://${process.env.REPLIT_DOMAINS}
📱 React app served from: ${buildPath}
🔑 Test accounts: admin/admin123, student1/admin123, faculty1/admin123
`);
});