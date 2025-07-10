const express = require('express');
const app = express();
const PORT = 3000;

console.log('=== PROXY DIAGNOSTIC TOOL ===');
console.log('Environment check:');
console.log('PORT:', process.env.PORT || 'not set');
console.log('NODE_ENV:', process.env.NODE_ENV || 'not set');
console.log('REPLIT_DOMAINS:', process.env.REPLIT_DOMAINS || 'not set');

// Simple test endpoint
app.get('/test', (req, res) => {
  console.log('Request received:', req.method, req.url);
  console.log('Headers:', req.headers);
  res.json({ 
    message: 'Server is working',
    timestamp: new Date().toISOString(),
    headers: req.headers
  });
});

// Start server with detailed logging
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server listening on 0.0.0.0:${PORT}`);
  console.log('External URL:', `https://${process.env.REPLIT_DOMAINS}`);
  console.log('Local URL:', `http://localhost:${PORT}`);
});

server.on('error', (err) => {
  console.error('❌ Server error:', err);
  if (err.code === 'EADDRINUSE') {
    console.error('Port 3000 is already in use');
  }
});

// Test internal connectivity
setTimeout(() => {
  console.log('\n=== TESTING CONNECTIVITY ===');
  const http = require('http');
  
  const options = {
    hostname: 'localhost',
    port: PORT,
    path: '/test',
    method: 'GET'
  };
  
  const req = http.request(options, (res) => {
    console.log('✅ Internal request successful');
    console.log('Status:', res.statusCode);
    
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('Response:', data);
    });
  });
  
  req.on('error', (err) => {
    console.error('❌ Internal request failed:', err.message);
  });
  
  req.end();
}, 2000);

console.log('Proxy check tool started...');