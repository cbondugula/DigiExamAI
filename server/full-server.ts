import express from 'express';
import cors from 'cors';
import path from 'path';
import { spawn } from 'child_process';
import dotenv from 'dotenv';
import { setupRoutes } from './routes-simple';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// API routes
setupRoutes(app);

// Start Vite dev server as a child process
const viteProcess = spawn('npx', ['vite', '--host', '0.0.0.0', '--port', '3001'], {
  cwd: path.join(process.cwd(), '../client'),
  stdio: 'inherit'
});

// Proxy all non-API requests to Vite dev server
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  
  // Proxy to Vite dev server
  const viteUrl = `http://localhost:3001${req.path}`;
  res.redirect(viteUrl);
});

// Handle process cleanup
process.on('SIGINT', () => {
  console.log('\nShutting down...');
  viteProcess.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  viteProcess.kill();
  process.exit(0);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 Digital Examination Platform - Full Stack Server');
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ API available at: http://localhost:${PORT}/api`);
  console.log(`✓ React App proxied from port 3001`);
  console.log('✓ Test accounts: admin/admin123, student1/admin123, faculty1/admin123');
});