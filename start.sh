#!/bin/bash

echo "Starting Digital Examination Platform..."

# Kill any existing processes
pkill -f "node production-server.js" 2>/dev/null || true
pkill -f "node simple-server.js" 2>/dev/null || true

# Wait a moment
sleep 2

# Start the production server
echo "Launching production server..."
node production-server.js