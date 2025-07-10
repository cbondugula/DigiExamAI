import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory storage for demo
const users = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin', fullName: 'System Administrator' },
  { id: 2, username: 'student1', password: 'admin123', role: 'student', fullName: 'John Doe' },
  { id: 3, username: 'faculty1', password: 'admin123', role: 'faculty', fullName: 'Dr. Jane Smith' }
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
      user: { id: user.id, username: user.username, role: user.role, fullName: user.fullName },
      token: 'demo-token-' + user.id
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Main page
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Digital Examination Platform</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .container { 
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            width: 100%;
            max-width: 400px;
        }
        h1 { 
            color: #333;
            text-align: center;
            margin-bottom: 0.5rem;
            font-size: 1.8rem;
        }
        .subtitle {
            color: #666;
            text-align: center;
            margin-bottom: 2rem;
            font-size: 0.9rem;
        }
        .form-group {
            margin-bottom: 1rem;
        }
        label {
            display: block;
            margin-bottom: 0.5rem;
            color: #555;
            font-weight: 500;
        }
        input {
            width: 100%;
            padding: 0.75rem;
            border: 2px solid #e1e5e9;
            border-radius: 6px;
            font-size: 1rem;
            transition: border-color 0.3s;
        }
        input:focus {
            outline: none;
            border-color: #667eea;
        }
        .btn {
            width: 100%;
            padding: 0.75rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 6px;
            font-size: 1rem;
            cursor: pointer;
            transition: opacity 0.3s;
        }
        .btn:hover {
            opacity: 0.9;
        }
        .test-accounts {
            margin-top: 1.5rem;
            padding: 1rem;
            background: #f8f9fa;
            border-radius: 6px;
        }
        .test-accounts h3 {
            color: #333;
            margin-bottom: 0.5rem;
            font-size: 0.9rem;
        }
        .account {
            font-size: 0.8rem;
            color: #666;
            margin-bottom: 0.2rem;
        }
        .dashboard {
            display: none;
        }
        .dashboard.active {
            display: block;
        }
        .stats {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin: 1rem 0;
        }
        .stat-card {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 1rem;
            border-radius: 6px;
            text-align: center;
        }
        .stat-value {
            font-size: 1.5rem;
            font-weight: bold;
        }
        .status {
            padding: 0.5rem;
            text-align: center;
            border-radius: 4px;
            margin-bottom: 1rem;
        }
        .success {
            background: #d4edda;
            color: #155724;
        }
        .error {
            background: #f8d7da;
            color: #721c24;
        }
    </style>
</head>
<body>
    <div class="container">
        <div id="loginForm">
            <h1>Digital Examination Platform</h1>
            <p class="subtitle">Indian University System</p>
            
            <div id="status"></div>
            
            <form id="login">
                <div class="form-group">
                    <label for="username">Username</label>
                    <input type="text" id="username" name="username" required>
                </div>
                
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" required>
                </div>
                
                <button type="submit" class="btn">Sign In</button>
            </form>
            
            <div class="test-accounts">
                <h3>Test Accounts:</h3>
                <div class="account">Administrator: admin / admin123</div>
                <div class="account">Student: student1 / admin123</div>
                <div class="account">Faculty: faculty1 / admin123</div>
            </div>
        </div>
        
        <div id="dashboard" class="dashboard">
            <h1>Dashboard</h1>
            <p class="subtitle">Welcome, <span id="userFullName"></span></p>
            
            <div class="stats">
                <div class="stat-card">
                    <div class="stat-value">24</div>
                    <div>Active Exams</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">1,567</div>
                    <div>Students</div>
                </div>
            </div>
            
            <button onclick="logout()" class="btn">Logout</button>
        </div>
    </div>

    <script>
        const loginForm = document.getElementById('login');
        const statusDiv = document.getElementById('status');
        const loginSection = document.getElementById('loginForm');
        const dashboardSection = document.getElementById('dashboard');
        
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ username, password })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    statusDiv.innerHTML = '<div class="status success">Login successful!</div>';
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('user', JSON.stringify(data.user));
                    
                    setTimeout(() => {
                        loginSection.style.display = 'none';
                        dashboardSection.classList.add('active');
                        document.getElementById('userFullName').textContent = data.user.fullName;
                    }, 1000);
                } else {
                    statusDiv.innerHTML = '<div class="status error">Invalid credentials</div>';
                }
            } catch (error) {
                statusDiv.innerHTML = '<div class="status error">Login failed: ' + error.message + '</div>';
            }
        });
        
        function logout() {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            loginSection.style.display = 'block';
            dashboardSection.classList.remove('active');
            statusDiv.innerHTML = '';
            document.getElementById('login').reset();
        }
        
        // Check if already logged in
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');
        if (token && user) {
            const userData = JSON.parse(user);
            loginSection.style.display = 'none';
            dashboardSection.classList.add('active');
            document.getElementById('userFullName').textContent = userData.fullName;
        }
    </script>
</body>
</html>
  `);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Digital Examination Platform running on port ${PORT}`);
  console.log(`✓ Access: http://localhost:${PORT}`);
  console.log(`✓ API: http://localhost:${PORT}/api`);
});