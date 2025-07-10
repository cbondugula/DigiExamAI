import express, { Request, Response } from 'express';
import cors from 'cors';
import { createServer } from 'http';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  role: string;
  fullName: string;
  department?: string;
  isActive: boolean;
  verificationStatus: string;
}

// Test users with hashed passwords (admin123)
const users: User[] = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@university.edu',
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu',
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
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu',
    role: 'student',
    fullName: 'John Doe',
    department: 'Computer Science',
    isActive: true,
    verificationStatus: 'verified'
  },
  {
    id: 3,
    username: 'faculty1',
    email: 'faculty1@university.edu',
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu',
    role: 'faculty',
    fullName: 'Dr. Jane Smith',
    department: 'Computer Science',
    isActive: true,
    verificationStatus: 'verified'
  }
];

const app = express();
const httpServer = createServer(app);
const port = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    message: 'Digital Examination Platform API is running',
    version: '1.0.0'
  });
});

// Authentication endpoints
app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    console.log('Login attempt for:', username);

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      });
    }

    const user = users.find(u => u.username === username && u.isActive);
    if (!user) {
      console.log('User not found:', username);
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      console.log('Invalid password for:', username);
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role: user.role
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log('Login successful for:', username);

    res.json({
      success: true,
      token,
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
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const { username, email, password, fullName, role = 'student', department } = req.body;

    if (!username || !email || !password || !fullName) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Check if user already exists
    const existingUser = users.find(u => u.username === username || u.email === email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: User = {
      id: users.length + 1,
      username,
      email,
      password: hashedPassword,
      fullName,
      role,
      department,
      isActive: true,
      verificationStatus: 'pending'
    };

    users.push(newUser);

    const token = jwt.sign(
      {
        id: newUser.id,
        username: newUser.username,
        role: newUser.role
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      success: true,
      token,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        fullName: newUser.fullName,
        role: newUser.role,
        department: newUser.department,
        isActive: newUser.isActive,
        verificationStatus: newUser.verificationStatus
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Dashboard endpoints
app.get('/api/dashboard/stats', (req: Request, res: Response) => {
  res.json({
    totalUsers: users.length,
    activeExams: 5,
    pendingEvaluations: 12,
    systemAlerts: 2,
    recentActivity: [
      { type: 'exam_created', message: 'New exam created: Mathematics Final', timestamp: new Date() },
      { type: 'user_registered', message: 'New student registered', timestamp: new Date() },
      { type: 'evaluation_completed', message: 'Evaluation completed for Physics Midterm', timestamp: new Date() }
    ]
  });
});

app.get('/api/dashboard/student', (req: Request, res: Response) => {
  res.json({
    upcomingExams: [
      { id: 1, title: 'Mathematics Final', date: '2024-01-15', time: '10:00 AM' },
      { id: 2, title: 'Physics Midterm', date: '2024-01-20', time: '2:00 PM' }
    ],
    recentResults: [
      { id: 1, subject: 'Computer Science', score: 85, grade: 'A', date: '2024-01-10' }
    ],
    notifications: [
      { id: 1, message: 'Your exam hall ticket is ready for download', type: 'info' }
    ]
  });
});

app.get('/api/dashboard/dean', (req: Request, res: Response) => {
  res.json({
    departmentStats: {
      totalStudents: 150,
      activeExams: 8,
      pendingEvaluations: 25,
      completedEvaluations: 102
    },
    recentActivity: [
      { type: 'exam_approved', message: 'Exam approved: Data Structures', timestamp: new Date() },
      { type: 'result_published', message: 'Results published for Algorithm Analysis', timestamp: new Date() }
    ]
  });
});

app.get('/api/dashboard/coe', (req: Request, res: Response) => {
  res.json({
    universityStats: {
      totalExams: 45,
      activeExams: 12,
      totalEvaluations: 1250,
      pendingEvaluations: 85
    },
    examSchedule: [
      { id: 1, subject: 'Mathematics', date: '2024-01-15', department: 'Engineering' },
      { id: 2, subject: 'Physics', date: '2024-01-20', department: 'Science' }
    ]
  });
});

// User management endpoints
app.get('/api/users', (req: Request, res: Response) => {
  const publicUsers = users.map(({ password, ...user }) => user);
  res.json(publicUsers);
});

app.get('/api/users/:id', (req: Request, res: Response) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  const { password, ...publicUser } = user;
  res.json(publicUser);
});

// Exam endpoints
app.get('/api/exams', (req: Request, res: Response) => {
  const mockExams = [
    {
      id: 1,
      title: 'Mathematics Final Exam',
      subject: 'Mathematics',
      date: '2024-01-15',
      duration: 180,
      status: 'upcoming',
      totalMarks: 100,
      department: 'Computer Science'
    },
    {
      id: 2,
      title: 'Physics Midterm',
      subject: 'Physics',
      date: '2024-01-20',
      duration: 120,
      status: 'ongoing',
      totalMarks: 80,
      department: 'Engineering'
    }
  ];
  res.json(mockExams);
});

// Results endpoints
app.get('/api/results', (req: Request, res: Response) => {
  const mockResults = [
    {
      id: 1,
      studentId: 2,
      examId: 1,
      score: 85,
      maxScore: 100,
      grade: 'A',
      status: 'published',
      evaluatedAt: new Date()
    }
  ];
  res.json(mockResults);
});

// Catch-all for unknown routes
app.all('*', (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path
  });
});

// Start server
httpServer.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Digital Examination Platform API Server`);
  console.log(`✓ Server running on port ${port}`);
  console.log(`✓ Health check: http://localhost:${port}/api/health`);
  console.log(`✓ API available at: http://localhost:${port}/api`);
  console.log(`✓ Test users: admin/admin123, student1/admin123, faculty1/admin123`);
  console.log(`✓ Frontend can connect to: http://localhost:${port}`);
});

export default app;