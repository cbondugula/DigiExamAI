import { Request, Response, Express } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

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

// In-memory storage for simplicity
const users: User[] = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@university.edu',
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu', // admin123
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
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu', // admin123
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
    password: '$2b$10$ZchmO2puTEKN93rK84zkEe2WmzKFZq1xGm0Q7pjF0P2CQQUfHcpvu', // admin123
    role: 'faculty',
    fullName: 'Dr. Jane Smith',
    department: 'Computer Science',
    isActive: true,
    verificationStatus: 'verified'
  }
];

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export function setupRoutes(app: Express) {
  // Health check endpoint
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ 
      status: 'healthy', 
      timestamp: new Date().toISOString(),
      message: 'Digital Examination Platform API is running' 
    });
  });

  // Authentication endpoints
  app.post('/api/auth/login', async (req: Request, res: Response) => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ 
          success: false, 
          message: 'Username and password are required' 
        });
      }

      const user = users.find(u => u.username === username && u.isActive);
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

      const token = jwt.sign(
        { 
          id: user.id, 
          username: user.username, 
          role: user.role 
        },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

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
    // Mock dashboard statistics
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
      message: 'Route not found' 
    });
  });
}