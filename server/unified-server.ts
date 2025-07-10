import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { setupRoutes } from './routes-simple';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// API routes
setupRoutes(app);

// Serve static files from client/dist if built, otherwise serve a simple HTML
const clientDistPath = path.join(process.cwd(), '../client/dist');
const clientSrcPath = path.join(process.cwd(), '../client');

// Simple HTML page with our app
app.get('*', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Digital Examination Platform</title>
        <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
        <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
          body { margin: 0; font-family: system-ui, -apple-system, sans-serif; }
          .gradient-bg { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
          .card { background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px); }
        </style>
      </head>
      <body>
        <div id="root">
          <div class="min-h-screen gradient-bg flex items-center justify-center p-4">
            <div class="card rounded-xl shadow-2xl p-8 w-full max-w-md">
              <div class="text-center mb-8">
                <h1 class="text-3xl font-bold text-gray-800 mb-2">Digital Examination Platform</h1>
                <p class="text-gray-600">Indian University System</p>
              </div>
              
              <form id="loginForm" class="space-y-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Username</label>
                  <input type="text" id="username" required 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter username">
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input type="password" id="password" required 
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter password">
                </div>
                
                <button type="submit" 
                  class="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-600 hover:to-indigo-700 transition duration-200">
                  Sign In
                </button>
              </form>
              
              <div class="mt-6 p-4 bg-blue-50 rounded-lg">
                <p class="text-sm text-blue-800 font-medium mb-2">Test Accounts:</p>
                <div class="text-xs text-blue-600 space-y-1">
                  <div>Admin: admin / admin123</div>
                  <div>Student: student1 / admin123</div>
                  <div>Faculty: faculty1 / admin123</div>
                </div>
              </div>
              
              <div id="dashboard" class="hidden">
                <h2 class="text-2xl font-bold text-gray-800 mb-4">Dashboard</h2>
                <div class="grid grid-cols-2 gap-4 mb-6">
                  <div class="bg-gradient-to-r from-green-400 to-blue-500 p-4 rounded-lg text-white">
                    <h3 class="font-semibold">Active Exams</h3>
                    <p class="text-2xl font-bold">12</p>
                  </div>
                  <div class="bg-gradient-to-r from-purple-400 to-pink-500 p-4 rounded-lg text-white">
                    <h3 class="font-semibold">Students</h3>
                    <p class="text-2xl font-bold">1,245</p>
                  </div>
                </div>
                <button onclick="logout()" class="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition">
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <script>
          document.getElementById('loginForm').onsubmit = async function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            try {
              const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
              });
              
              if (response.ok) {
                const data = await response.json();
                localStorage.setItem('token', data.token);
                document.getElementById('loginForm').parentElement.style.display = 'none';
                document.getElementById('dashboard').style.display = 'block';
              } else {
                alert('Invalid credentials');
              }
            } catch (error) {
              alert('Login failed: ' + error.message);
            }
          };
          
          function logout() {
            localStorage.removeItem('token');
            location.reload();
          }
          
          // Check if already logged in
          if (localStorage.getItem('token')) {
            document.getElementById('loginForm').parentElement.style.display = 'none';
            document.getElementById('dashboard').style.display = 'block';
          }
        </script>
      </body>
    </html>
  `);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 Digital Examination Platform');
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ API available at: http://localhost:${PORT}/api`);
  console.log(`✓ Web interface: http://localhost:${PORT}`);
  console.log('✓ Test accounts: admin/admin123, student1/admin123, faculty1/admin123');
});