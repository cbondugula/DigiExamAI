#!/bin/bash

# Start the client development server
cd client
echo "Starting Digital Examination Platform Client..."
echo "Client dependencies:"
echo "✓ React 19"
echo "✓ Vite"
echo "✓ TailwindCSS"
echo "✓ Wouter (routing)"
echo "✓ Lucide React (icons)"
echo "✓ React Query"
echo ""
echo "Starting Vite development server on port 3000..."
npx vite --port 3000 --host 0.0.0.0