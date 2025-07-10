#!/usr/bin/env node

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Digital Examination Platform...');

// Check if React build exists
const buildPath = path.join(__dirname, 'client', 'dist');
if (!fs.existsSync(buildPath)) {
  console.error('❌ React build not found. Please build the client first.');
  process.exit(1);
}

// Start the production server
const server = spawn('node', ['production-server.js'], {
  stdio: 'inherit',
  cwd: __dirname
});

server.on('error', (err) => {
  console.error('❌ Failed to start server:', err);
  process.exit(1);
});

server.on('exit', (code) => {
  console.log(`🛑 Server exited with code ${code}`);
  process.exit(code);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down...');
  server.kill('SIGTERM');
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down...');
  server.kill('SIGTERM');
});

console.log('✅ Server starting...');