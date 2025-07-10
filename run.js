const { spawn } = require('child_process');
const path = require('path');

console.log('Digital Examination Platform Starting...');

// Start backend
const backend = spawn('tsx', ['working-backend.ts'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'pipe'
});

backend.stdout.on('data', (data) => {
  console.log(`Backend: ${data}`);
});

backend.stderr.on('data', (data) => {
  console.error(`Backend Error: ${data}`);
});

// Start frontend after backend starts
setTimeout(() => {
  const frontend = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '3000'], {
    cwd: path.join(__dirname, 'client'),
    stdio: 'pipe'
  });

  frontend.stdout.on('data', (data) => {
    console.log(`Frontend: ${data}`);
  });

  frontend.stderr.on('data', (data) => {
    console.error(`Frontend Error: ${data}`);
  });

  console.log('Both services starting...');
  console.log('Backend: http://localhost:5000');
  console.log('Frontend: http://localhost:3000');
}, 2000);

process.on('SIGTERM', () => {
  backend.kill();
  process.exit(0);
});