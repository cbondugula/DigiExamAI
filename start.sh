#!/bin/bash

echo "🚀 Starting Digital Examination Platform..."

# Kill any existing processes
pkill -f tsx
pkill -f vite

# Start backend in background
echo "Starting backend server..."
cd server && tsx working-backend.ts &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend in background  
echo "Starting frontend server..."
cd /home/runner/workspace/client && npx vite --host 0.0.0.0 --port 3000 &
FRONTEND_PID=$!

echo "✅ Services started:"
echo "📊 Backend API: http://localhost:5000"  
echo "🌐 Frontend App: http://localhost:3000"
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"

# Keep script running
wait