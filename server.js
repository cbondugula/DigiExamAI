const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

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

// Dean Dashboard API
app.get('/api/dean/students', (req, res) => {
  const students = [
    {
      id: 1, rollNumber: 'MBBS2025001', fullName: 'Aarti Sharma', program: 'MBBS', year: 2, semester: 4,
      attendance: 85, feesStatus: 'paid', isEligible: true,
      noDuesStatus: { library: true, hostel: true, fees: true, laboratory: true }
    },
    {
      id: 2, rollNumber: 'BDS2025002', fullName: 'Rohit Kumar', program: 'BDS', year: 3, semester: 6,
      attendance: 72, feesStatus: 'pending', isEligible: false,
      noDuesStatus: { library: true, hostel: false, fees: false, laboratory: true }
    },
    {
      id: 3, rollNumber: 'NURS2025003', fullName: 'Priya Singh', program: 'Nursing', year: 1, semester: 2,
      attendance: 90, feesStatus: 'paid', isEligible: true,
      noDuesStatus: { library: true, hostel: true, fees: true, laboratory: true }
    },
    {
      id: 4, rollNumber: 'ENG2025004', fullName: 'Vikash Patel', program: 'Engineering', year: 4, semester: 8,
      attendance: 78, feesStatus: 'paid', isEligible: true,
      noDuesStatus: { library: true, hostel: true, fees: true, laboratory: true }
    }
  ];

  const stats = {
    totalStudents: students.length,
    eligibleStudents: students.filter(s => s.attendance >= 75 && s.feesStatus === 'paid').length,
    pendingApprovals: students.filter(s => !s.isEligible).length,
    averageAttendance: students.reduce((sum, s) => sum + s.attendance, 0) / students.length
  };

  res.json({ students, stats });
});

app.post('/api/dean/approve-students', (req, res) => {
  const { studentIds } = req.body;
  res.json({ 
    success: true, 
    message: `${studentIds.length} students approved for examinations`,
    approvedStudents: studentIds
  });
});

// CoE Dashboard API
app.get('/api/coe/examinations', (req, res) => {
  const examinations = [
    {
      id: 1,
      title: 'Anatomy Final Examination',
      subject: 'Human Anatomy',
      program: 'MBBS',
      examDate: '2025-07-15T09:00:00Z',
      duration: 180,
      totalMarks: 100,
      registeredStudents: 45,
      status: 'scheduled',
      questionPapers: [
        {
          id: 1, examId: 1, title: 'Anatomy Final A', variant: 'A', totalMarks: 100, timeLimit: 180,
          isSelected: false, isLocked: false, createdBy: 'Dr. Gupta', createdAt: '2025-07-10T10:00:00Z'
        },
        {
          id: 2, examId: 1, title: 'Anatomy Final B', variant: 'B', totalMarks: 100, timeLimit: 180,
          isSelected: true, isLocked: false, createdBy: 'Dr. Singh', createdAt: '2025-07-10T11:00:00Z'
        },
        {
          id: 3, examId: 1, title: 'Anatomy Final C', variant: 'C', totalMarks: 100, timeLimit: 180,
          isSelected: false, isLocked: false, createdBy: 'Dr. Verma', createdAt: '2025-07-10T12:00:00Z'
        }
      ]
    },
    {
      id: 2,
      title: 'Oral Pathology Mid-term',
      subject: 'Oral Pathology',
      program: 'BDS',
      examDate: '2025-07-20T14:00:00Z',
      duration: 120,
      totalMarks: 75,
      registeredStudents: 32,
      status: 'scheduled',
      questionPapers: [
        {
          id: 4, examId: 2, title: 'Oral Path A', variant: 'A', totalMarks: 75, timeLimit: 120,
          isSelected: false, isLocked: false, createdBy: 'Dr. Malhotra', createdAt: '2025-07-09T09:00:00Z'
        },
        {
          id: 5, examId: 2, title: 'Oral Path B', variant: 'B', totalMarks: 75, timeLimit: 120,
          isSelected: false, isLocked: false, createdBy: 'Dr. Jain', createdAt: '2025-07-09T10:00:00Z'
        },
        {
          id: 6, examId: 2, title: 'Oral Path C', variant: 'C', totalMarks: 75, timeLimit: 120,
          isSelected: false, isLocked: false, createdBy: 'Dr. Shah', createdAt: '2025-07-09T11:00:00Z'
        }
      ]
    }
  ];

  const stats = {
    totalExams: examinations.length,
    scheduledExams: examinations.filter(e => e.status === 'scheduled').length,
    activeExams: examinations.filter(e => e.status === 'active').length,
    completedExams: examinations.filter(e => e.status === 'completed').length,
    totalStudentsRegistered: examinations.reduce((sum, e) => sum + e.registeredStudents, 0),
    hallTicketsGenerated: 67
  };

  res.json({ examinations, stats });
});

app.post('/api/coe/select-question-paper', (req, res) => {
  const { examId, questionPaperId } = req.body;
  res.json({ 
    success: true, 
    message: 'Question paper selected successfully',
    examId,
    selectedQuestionPaperId: questionPaperId
  });
});

app.post('/api/coe/generate-hall-tickets', (req, res) => {
  const { examId } = req.body;
  res.json({ 
    success: true, 
    message: 'Hall tickets generated successfully',
    examId,
    ticketsGenerated: 45
  });
});

// Evaluator Dashboard API
app.get('/api/evaluator/assignments', (req, res) => {
  const assignments = [
    {
      id: 1,
      examTitle: 'Anatomy Final Examination',
      subject: 'Human Anatomy',
      program: 'MBBS',
      totalScripts: 45,
      evaluatedScripts: 32,
      pendingScripts: 13,
      deadline: '2025-07-25T23:59:59Z',
      status: 'in_progress',
      evaluationType: 'dual', // MBBS/BDS require dual evaluation
      minTimePerScript: 7 // minutes
    },
    {
      id: 2,
      examTitle: 'Nursing Fundamentals',
      subject: 'Nursing Fundamentals',
      program: 'Nursing',
      totalScripts: 28,
      evaluatedScripts: 28,
      pendingScripts: 0,
      deadline: '2025-07-20T23:59:59Z',
      status: 'completed',
      evaluationType: 'single', // Nursing requires single evaluation
      minTimePerScript: 7
    }
  ];

  const stats = {
    totalAssignments: assignments.length,
    completedAssignments: assignments.filter(a => a.status === 'completed').length,
    pendingAssignments: assignments.filter(a => a.status === 'in_progress').length,
    totalScriptsEvaluated: assignments.reduce((sum, a) => sum + a.evaluatedScripts, 0),
    averageTimePerScript: 8.5
  };

  res.json({ assignments, stats });
});

app.get('/api/evaluator/scripts/:assignmentId', (req, res) => {
  const scripts = [
    {
      id: 1,
      studentRollNumber: 'MBBS2025001',
      studentName: 'Aarti Sharma',
      submissionTime: '2025-07-15T12:00:00Z',
      status: 'pending',
      aiSuggestedMarks: 75,
      aiConfidence: 0.85
    },
    {
      id: 2,
      studentRollNumber: 'MBBS2025002',
      studentName: 'Rahul Verma',
      submissionTime: '2025-07-15T12:15:00Z',
      status: 'evaluated',
      marksAwarded: 78,
      evaluationTime: '2025-07-16T10:30:00Z'
    }
  ];

  res.json({ scripts });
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