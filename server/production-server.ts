import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { setupRoutes } from './routes-simple';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// API routes
setupRoutes(app);

// Serve static files from client build
const clientBuildPath = path.join(process.cwd(), '../client/dist');
app.use(express.static(clientBuildPath));

// Handle React routing - serve index.html for all non-API routes
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    res.status(404).json({ error: 'API endpoint not found' });
    return;
  }
  res.sendFile(path.join(clientBuildPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 Digital Examination Platform (Production)');
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ API available at: http://localhost:${PORT}/api`);
  console.log(`✓ Frontend: http://localhost:${PORT}`);
  console.log('✓ Test accounts: admin/admin123, student1/admin123, faculty1/admin123');
});