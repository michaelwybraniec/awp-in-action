#!/bin/bash

# Development script for Self-Optimizing Frontend App
# This script starts the development environment

set -e

echo "🚀 Starting development environment..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start Tailwind CSS in watch mode
echo "🎨 Starting Tailwind CSS watch mode..."
npm run css:build &
TAILWIND_PID=$!

# Start Vite development server
echo "🌐 Starting Vite development server..."
npm run dev &
VITE_PID=$!

# Function to cleanup on exit
cleanup() {
    echo "🛑 Stopping development servers..."
    kill $TAILWIND_PID 2>/dev/null || true
    kill $VITE_PID 2>/dev/null || true
    exit 0
}

# Trap Ctrl+C
trap cleanup SIGINT

echo "✅ Development environment started!"
echo "🌐 App: http://localhost:3000"
echo "🎨 Tailwind CSS: Watching for changes"
echo "📝 Press Ctrl+C to stop"

# Wait for processes
wait
