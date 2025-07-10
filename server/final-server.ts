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

// API routes first
setupRoutes(app);

// Check if build exists, if not serve development fallback
const clientBuildPath = path.join(process.cwd(), '../client/dist');
const clientIndexPath = path.join(clientBuildPath, 'index.html');

try {
  // Try to serve built React app
  app.use(express.static(clientBuildPath));
  
  // Handle React routing - serve index.html for all non-API routes
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ error: 'API endpoint not found' });
    }
    res.sendFile(clientIndexPath);
  });
} catch (error) {
  // Fallback if build doesn't exist
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) {
      return res.status(404).json({ error: 'API endpoint not found' });
    }
    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Digital Examination Platform</title>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
          <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
          <script src="https://cdn.tailwindcss.com"></script>
        </head>
        <body>
          <div id="root">
            <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
              <div class="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md">
                <h1 class="text-3xl font-bold text-center mb-6 text-gray-800">Digital Examination Platform</h1>
                <p class="text-center text-gray-600 mb-8">Build in progress. Please wait...</p>
                <div class="animate-pulse flex space-x-4">
                  <div class="rounded-full bg-blue-400 h-12 w-12"></div>
                  <div class="flex-1 space-y-2 py-1">
                    <div class="h-4 bg-blue-400 rounded w-3/4"></div>
                    <div class="h-4 bg-blue-400 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `);
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 Digital Examination Platform - Production Server');
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ API available at: http://localhost:${PORT}/api`);
  console.log(`✓ React App: http://localhost:${PORT}`);
  console.log('✓ Test accounts: admin/admin123, student1/admin123, faculty1/admin123');
});