import express from 'express';
import path from 'path';
import { setupRoutes } from './routes-simple';

const app = express();
const PORT = process.env.PORT || 3000;

// Basic middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup API routes
setupRoutes(app);

// Serve static files
const staticPath = path.join(__dirname, '../client/dist');
app.use(express.static(staticPath));

// Handle all routes
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'Not found' });
  }
  
  res.sendFile(path.join(staticPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log('🚀 Server running on port', PORT);
  console.log('✅ React app available at http://localhost:' + PORT);
  console.log('✅ API available at http://localhost:' + PORT + '/api');
  console.log('🔑 Login: admin/admin123, student1/admin123, faculty1/admin123');
});