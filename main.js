#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Digital Examination Platform...');

// Start backend server
const backend = spawn('tsx', ['working-backend.ts'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit'
});

// Start frontend server  
const frontend = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '3000'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'inherit'
});

// Handle process cleanup
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...');
  backend.kill();
  frontend.kill();
  process.exit();
});

backend.on('close', (code) => {
  console.log(`Backend process exited with code ${code}`);
});

frontend.on('close', (code) => {
  console.log(`Frontend process exited with code ${code}`);
});

console.log('✅ Both servers starting...');
console.log('📊 Backend API: http://localhost:5000');
console.log('🌐 Frontend App: http://localhost:3000');