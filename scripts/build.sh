#!/bin/bash

# Build script for Self-Optimizing Frontend App
# This script handles the complete build process

set -e

echo "🚀 Starting build process..."

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build Tailwind CSS
echo "🎨 Building Tailwind CSS..."
npm run css:prod

# Build the application
echo "🏗️ Building application..."
npm run build

# Check if build was successful
if [ -d "dist" ]; then
    echo "✅ Build completed successfully!"
    echo "📁 Output directory: dist/"
    echo "🌐 You can now deploy the contents of the dist/ folder"
else
    echo "❌ Build failed!"
    exit 1
fi

echo "🎉 Build process completed!"
