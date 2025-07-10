import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { setupRoutes } from './routes';
import { createTestUser } from './simple-db-fix';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = createServer(app);
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Setup API routes
setupRoutes(app);

// Initialize test user
createTestUser().then(() => {
  console.log('Test user initialized successfully');
}).catch((error) => {
  console.error('Note: Test user might already exist:', error.message);
});

// Start server
httpServer.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
  console.log(`Health check: http://localhost:${port}/api/health`);
});

export default app;