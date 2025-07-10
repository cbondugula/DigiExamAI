import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { setupRoutes } from './routes-simple';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = createServer(app);
const port = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json());

// Setup API routes
setupRoutes(app);

// Start server
httpServer.listen(port, '0.0.0.0', () => {
  console.log(`✓ Server running on port ${port}`);
  console.log(`✓ API available at: http://localhost:${port}/api`);
  console.log(`✓ Health check: http://localhost:${port}/api/health`);
  console.log(`✓ Frontend should connect to: http://localhost:${port}`);
});

export default app;