const { spawn } = require('child_process');
const path = require('path');

// Kill any existing server processes
const killExisting = spawn('pkill', ['-f', 'server.js'], { stdio: 'inherit' });

killExisting.on('close', (code) => {
  console.log('🔄 Restarting Digital Examination Platform Server...');
  
  // Wait a moment then start new server
  setTimeout(() => {
    const server = spawn('node', ['server.js'], { 
      stdio: 'inherit',
      cwd: process.cwd(),
      env: { ...process.env, PORT: 3000 }
    });
    
    server.on('error', (err) => {
      console.error('Server error:', err);
    });
    
    console.log('✅ Comprehensive Examination Platform Server Started');
    console.log('🎓 Features Available:');
    console.log('- Dean Dashboard: Student eligibility verification');
    console.log('- CoE Dashboard: Examination scheduling & question papers');
    console.log('- Evaluator Dashboard: AI-assisted evaluation');
    console.log('- React/TypeScript components only (no HTML)');
    
  }, 2000);
});