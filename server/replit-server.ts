import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { setupRoutes } from './routes-simple';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Replit-specific configuration
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Enhanced CORS for Replit environment
app.use(cors({
  origin: function (origin, callback) {
    // Allow all origins in development
    if (!origin) return callback(null, true);
    if (origin.includes('replit.dev') || origin.includes('replit.app') || origin.includes('localhost')) {
      return callback(null, true);
    }
    return callback(null, true); // Allow all for now
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
  exposedHeaders: ['Content-Length', 'X-Foo', 'X-Bar']
}));

// Parse JSON and URL encoded data
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// API routes first
setupRoutes(app);

// Serve static files from React build
const clientBuildPath = path.resolve(__dirname, '../client/dist');
console.log(`Serving static files from: ${clientBuildPath}`);

// Static file middleware
app.use(express.static(clientBuildPath, {
  index: false, // Don't serve index.html automatically
  maxAge: '1d',
  etag: false
}));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Catch-all handler for React app
app.get('*', (req, res) => {
  // Skip API routes
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  
  const indexPath = path.join(clientBuildPath, 'index.html');
  console.log(`Serving React app from: ${indexPath}`);
  
  res.sendFile(indexPath, (err) => {
    if (err) {
      console.error('Error serving index.html:', err);
      res.status(500).json({ error: 'Failed to serve application' });
    }
  });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Start server
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('=====================================');
  console.log('🚀 Digital Examination Platform');
  console.log('=====================================');
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`✅ API endpoints: http://localhost:${PORT}/api/*`);
  console.log(`✅ React App: http://localhost:${PORT}`);
  console.log(`✅ Health check: http://localhost:${PORT}/health`);
  console.log('=====================================');
  console.log('📝 Test accounts:');
  console.log('   - admin/admin123 (Administrator)');
  console.log('   - student1/admin123 (Student)');
  console.log('   - faculty1/admin123 (Faculty)');
  console.log('=====================================');
});

// Graceful shutdown
const gracefulShutdown = () => {
  console.log('Received shutdown signal, closing server...');
  server.close(() => {
    console.log('Server closed successfully');
    process.exit(0);
  });
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

export default app;