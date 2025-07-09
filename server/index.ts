import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import { setupRoutes } from './routes-simple';
import { setupSampleData } from './sampleData';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = createServer(app);
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// WebSocket setup for real-time features
const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

// Store connected clients for broadcasting
const clients = new Map();

wss.on('connection', (ws, req) => {
  const clientId = Date.now().toString();
  clients.set(clientId, ws);
  
  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message.toString());
      // Handle different message types
      if (data.type === 'authenticate') {
        // Handle authentication
        ws.send(JSON.stringify({ type: 'authenticated', clientId }));
      }
    } catch (error) {
      console.error('WebSocket message error:', error);
    }
  });
  
  ws.on('close', () => {
    clients.delete(clientId);
  });
});

// Broadcast function for real-time updates
export const broadcast = (message: any) => {
  const messageStr = JSON.stringify(message);
  clients.forEach((ws) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(messageStr);
    }
  });
};

// Setup API routes
setupRoutes(app);

// Initialize sample data
setupSampleData().then(() => {
  console.log('Sample data initialized successfully');
}).catch((error) => {
  console.error('Failed to initialize sample data:', error);
});

// Start server
httpServer.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
  console.log(`WebSocket server available at ws://localhost:${port}/ws`);
});

export default app;