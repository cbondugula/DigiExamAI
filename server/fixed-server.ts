import express from 'express';
import path from 'path';
import { setupRoutes } from './routes-simple';

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy - important for Replit
app.set('trust proxy', 1);

// Basic middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Log all requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Setup API routes FIRST
setupRoutes(app);

// Serve the React build files
const buildPath = path.join(__dirname, '../client/dist');
console.log('Serving static files from:', buildPath);

// Static files middleware
app.use('/', express.static(buildPath, {
  index: false,
  fallthrough: true
}));

// Serve assets specifically  
app.use('/assets', express.static(path.join(buildPath, 'assets')));

// Handle all other routes with React app
app.get('*', (req, res) => {
  // Skip API routes
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API route not found' });
  }
  
  // Serve the React app
  const indexPath = path.join(buildPath, 'index.html');
  console.log('Serving React app for:', req.path);
  res.sendFile(indexPath);
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('=================================');
  console.log('🎯 FIXED SERVER RUNNING');
  console.log('=================================');
  console.log(`Port: ${PORT}`);
  console.log(`React App: http://localhost:${PORT}`);
  console.log(`API: http://localhost:${PORT}/api`);
  console.log('=================================');
  console.log('Test Accounts:');
  console.log('admin/admin123');
  console.log('student1/admin123'); 
  console.log('faculty1/admin123');
  console.log('=================================');
});

// Handle shutdown
process.on('SIGTERM', () => {
  console.log('Shutting down...');
  server.close();
});

process.on('SIGINT', () => {
  console.log('Shutting down...');
  server.close();
});