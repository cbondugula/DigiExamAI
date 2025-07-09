import { Express, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { storage } from './storage';
import { broadcast } from './index';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Auth middleware
const authenticateToken = (req: Request, res: Response, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

export function setupRoutes(app: Express) {
  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
  });

  // Authentication routes
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { username, password } = req.body;
      
      const user = await storage.getUserByUsername(username);
      if (!user || !await bcrypt.compare(password, user.passwordHash)) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      const { passwordHash, ...userWithoutPassword } = user;
      res.json({ token, user: userWithoutPassword });
    } catch (error) {
      res.status(500).json({ error: 'Login failed' });
    }
  });

  app.post('/api/auth/register', async (req, res) => {
    try {
      const { username, email, password, fullName, role, department } = req.body;
      
      // Check if user already exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ error: 'Username already exists' });
      }

      const existingEmail = await storage.getUserByEmail(email);
      if (existingEmail) {
        return res.status(400).json({ error: 'Email already exists' });
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, 10);

      // Create user
      const user = await storage.createUser({
        username,
        email,
        passwordHash,
        fullName,
        role: role || 'student',
        department,
        isActive: true,
        verificationStatus: 'pending'
      });

      const token = jwt.sign(
        { id: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      const { passwordHash: _, ...userWithoutPassword } = user;
      res.json({ token, user: userWithoutPassword });
    } catch (error) {
      res.status(500).json({ error: 'Registration failed' });
    }
  });

  // Dashboard routes
  app.get('/api/dashboard/student', authenticateToken, async (req, res) => {
    try {
      const user = req.user as any;
      const student = await storage.getStudentByUserId(user.id);
      const registrations = await storage.getRegistrationsByStudent(student?.id || 0);
      const results = await storage.getResultsByStudent(student?.id || 0);
      const notifications = await storage.getNotificationsByUser(user.id);

      res.json({
        profile: student,
        upcomingExams: 3,
        registrations: registrations.length,
        results: results.length,
        unreadNotifications: notifications.filter((n: any) => !n.isRead).length,
        eligibilityStatus: 'eligible'
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
  });

  app.get('/api/dashboard/dean', authenticateToken, async (req, res) => {
    try {
      const students = await storage.getStudentsByProgram('all');
      const examinations = await storage.getUpcomingExaminations();
      
      res.json({
        totalStudents: students.length,
        upcomingExams: examinations.length,
        eligibilityInsights: {
          eligible: students.filter(s => s.isEligible).length,
          ineligible: students.filter(s => !s.isEligible).length
        },
        attendanceAnalytics: {
          averageAttendance: students.reduce((sum, s) => sum + s.attendance, 0) / students.length,
          lowAttendance: students.filter(s => s.attendance < 75).length
        }
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
  });

  app.get('/api/dashboard/coe', authenticateToken, async (req, res) => {
    try {
      const examinations = await storage.getUpcomingExaminations();
      const evaluators = await storage.getUsersByRole('evaluator');
      
      res.json({
        activeExams: examinations.filter(e => e.status === 'active').length,
        totalEvaluators: evaluators.length,
        questionPaperStatus: {
          pending: 5,
          approved: 12,
          rejected: 2
        },
        examHealth: {
          scheduled: examinations.filter(e => e.status === 'scheduled').length,
          active: examinations.filter(e => e.status === 'active').length,
          completed: examinations.filter(e => e.status === 'completed').length
        }
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
  });

  app.get('/api/admin/system-stats', authenticateToken, async (req, res) => {
    try {
      const users = await storage.getUsersByRole('all');
      
      res.json({
        totalUsers: users.length,
        activeSessions: 25,
        systemUptime: '99.9%',
        storageUsed: '47.2GB'
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch system stats' });
    }
  });

  // Students routes
  app.get('/api/students', authenticateToken, async (req, res) => {
    try {
      const students = await storage.getStudentsByProgram('all');
      res.json(students);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch students' });
    }
  });

  // Subjects routes
  app.get('/api/subjects', authenticateToken, async (req, res) => {
    try {
      const subjects = await storage.getSubjectsByDepartment('all');
      res.json(subjects);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch subjects' });
    }
  });

  // Examinations routes
  app.get('/api/examinations', authenticateToken, async (req, res) => {
    try {
      const examinations = await storage.getUpcomingExaminations();
      res.json(examinations);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch examinations' });
    }
  });

  // Evaluations routes
  app.get('/api/evaluations', authenticateToken, async (req, res) => {
    try {
      const user = req.user as any;
      const evaluations = await storage.getEvaluationsByEvaluator(user.id);
      res.json(evaluations);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch evaluations' });
    }
  });

  // Answer scripts routes
  app.get('/api/answer-scripts', authenticateToken, async (req, res) => {
    try {
      const answerScripts = await storage.getAnswerScriptsByExam(1);
      res.json(answerScripts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch answer scripts' });
    }
  });

  // Notifications routes
  app.get('/api/notifications', authenticateToken, async (req, res) => {
    try {
      const user = req.user as any;
      const notifications = await storage.getNotificationsByUser(user.id);
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch notifications' });
    }
  });

  // Exam registrations routes
  app.get('/api/exam-registrations', authenticateToken, async (req, res) => {
    try {
      const { studentId } = req.query;
      if (studentId) {
        const registrations = await storage.getRegistrationsByStudent(Number(studentId));
        res.json(registrations);
      } else {
        res.json([]);
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch exam registrations' });
    }
  });

  // Results routes
  app.get('/api/results', authenticateToken, async (req, res) => {
    try {
      const { studentId } = req.query;
      if (studentId) {
        const results = await storage.getResultsByStudent(Number(studentId));
        res.json(results);
      } else {
        res.json([]);
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch results' });
    }
  });

  // Users routes
  app.get('/api/users', authenticateToken, async (req, res) => {
    try {
      const { role } = req.query;
      const users = await storage.getUsersByRole(role as string || 'all');
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  });

  // Question papers routes
  app.get('/api/question-papers', authenticateToken, async (req, res) => {
    try {
      const questionPapers = await storage.getQuestionPapersByExam(1);
      res.json(questionPapers);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch question papers' });
    }
  });

  // API catch-all route for undefined endpoints
  app.all('/api/*', (req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });
}