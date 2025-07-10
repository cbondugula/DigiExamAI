#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Digital Examination Platform...');

// Start backend server
const backend = spawn('tsx', ['working-backend.ts'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit'
});

// Start frontend server after a short delay
setTimeout(() => {
  const frontend = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '3000'], {
    cwd: path.join(__dirname, 'client'),
    stdio: 'inherit'
  });

  frontend.on('close', (code) => {
    console.log(`Frontend process exited with code ${code}`);
  });
}, 2000);

// Handle process cleanup
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...');
  backend.kill();
  process.exit();
});

backend.on('close', (code) => {
  console.log(`Backend process exited with code ${code}`);
});

console.log('✅ Starting servers...');
console.log('📊 Backend API will be available at: http://localhost:5000');
console.log('🌐 Frontend App will be available at: http://localhost:3000');