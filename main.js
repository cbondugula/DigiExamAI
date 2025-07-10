const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Digital Examination Platform...');

// Start backend server
const backend = spawn('tsx', ['working-backend.ts'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit'
});

// Start frontend server  
const frontend = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '3000', '--force'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'inherit'
});

// Handle cleanup
process.on('SIGTERM', () => {
  backend.kill();
  frontend.kill();
  process.exit(0);
});

process.on('SIGINT', () => {
  backend.kill();
  frontend.kill();
  process.exit(0);
});

console.log('✅ Both servers starting...');
console.log('📊 Backend API: http://localhost:5000');
console.log('🌐 Frontend React App: http://localhost:3000');