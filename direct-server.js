// Direct server without any fancy features - just basic functionality
require('http').createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.end();
    return;
  }
  
  if (req.url === '/api/health') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      message: 'Simple server running'
    }));
    return;
  }
  
  if (req.url === '/api/auth/login' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { username, password } = JSON.parse(body);
        if ((username === 'admin' || username === 'student1' || username === 'faculty1') && password === 'admin123') {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({
            success: true,
            token: 'test-token-' + Date.now(),
            user: { username, role: username === 'admin' ? 'admin' : 'student' }
          }));
        } else {
          res.statusCode = 401;
          res.end(JSON.stringify({ success: false, message: 'Invalid credentials' }));
        }
      } catch (e) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }
  
  // Serve static files
  const fs = require('fs');
  const path = require('path');
  
  if (req.url.startsWith('/api/')) {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'API not found' }));
    return;
  }
  
  // Serve React app
  const indexPath = path.join(__dirname, 'client', 'dist', 'index.html');
  try {
    const content = fs.readFileSync(indexPath);
    res.setHeader('Content-Type', 'text/html');
    res.end(content);
  } catch (e) {
    res.statusCode = 500;
    res.end('Application not built. Please build the React app first.');
  }
}).listen(3000, () => {
  console.log('Server running on port 3000');
  console.log('External URL: https://' + process.env.REPLIT_DOMAINS);
});