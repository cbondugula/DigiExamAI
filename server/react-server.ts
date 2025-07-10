import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { setupRoutes } from './routes-simple';
import { createServer } from 'vite';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// API routes
setupRoutes(app);

// Create Vite server in middleware mode
const vite = await createServer({
  server: { 
    middlewareMode: true,
    host: '0.0.0.0'
  },
  appType: 'spa',
  root: path.join(process.cwd(), '../client')
});

// Use vite's connect instance as middleware
app.use(vite.ssrFixStacktrace);
app.use(vite.middlewares);

app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 Digital Examination Platform - React + API Server');
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ API available at: http://localhost:${PORT}/api`);
  console.log(`✓ React App: http://localhost:${PORT}`);
  console.log('✓ Test accounts: admin/admin123, student1/admin123, faculty1/admin123');
});