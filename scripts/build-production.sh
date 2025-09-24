#!/bin/bash

# Production Build Script for Self-Optimizing Frontend App
# This script handles the complete production build process

set -e  # Exit on any error

echo "🚀 Starting production build process..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Please run this script from the project root."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

print_status "Node.js version: $(node --version)"
print_status "npm version: $(npm --version)"

# Clean previous builds
print_status "Cleaning previous builds..."
npm run clean

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    print_status "Installing dependencies..."
    npm install
fi

# Update dependencies to latest compatible versions
print_status "Updating dependencies..."
npm update

# Run linting (if configured)
print_status "Running linting..."
npm run lint || print_warning "Linting failed or not configured"

# Run tests (if configured)
print_status "Running tests..."
npm run test || print_warning "Tests failed or not configured"

# Build CSS for production
print_status "Building CSS for production..."
npm run css:prod

# Build the application for production
print_status "Building application for production..."
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    print_error "Build failed - dist directory not created"
    exit 1
fi

# Get build size information
print_status "Build size information:"
npm run size:check

# Create build info file
print_status "Creating build info..."
cat > dist/build-info.json << EOF
{
  "buildTime": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "buildVersion": "$(node -p "require('./package.json').version")",
  "buildMode": "production",
  "nodeVersion": "$(node --version)",
  "npmVersion": "$(npm --version)",
  "gitCommit": "$(git rev-parse HEAD 2>/dev/null || echo 'unknown')",
  "gitBranch": "$(git branch --show-current 2>/dev/null || echo 'unknown')",
  "buildSize": "$(du -sh dist | cut -f1)"
}
EOF

# Create deployment manifest
print_status "Creating deployment manifest..."
cat > dist/deployment-manifest.json << EOF
{
  "appName": "Self-Optimizing Frontend App",
  "version": "$(node -p "require('./package.json').version")",
  "buildTime": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "environment": "production",
  "files": [
    {
      "name": "index.html",
      "size": "$(stat -f%z dist/index.html 2>/dev/null || stat -c%s dist/index.html 2>/dev/null || echo 'unknown')",
      "type": "html"
    },
    {
      "name": "assets",
      "size": "$(du -sh dist/assets | cut -f1)",
      "type": "directory"
    }
  ],
  "checksums": {
    "index.html": "$(shasum -a 256 dist/index.html 2>/dev/null | cut -d' ' -f1 || echo 'unknown')"
  }
}
EOF

# Validate build
print_status "Validating build..."
if [ -f "dist/index.html" ]; then
    print_success "index.html created successfully"
else
    print_error "index.html not found in dist directory"
    exit 1
fi

# Check for critical files
critical_files=("dist/index.html" "dist/assets")
for file in "${critical_files[@]}"; do
    if [ -e "$file" ]; then
        print_success "✓ $file exists"
    else
        print_error "✗ $file missing"
        exit 1
    fi
done

# Create .htaccess for Apache servers (if needed)
print_status "Creating .htaccess for Apache servers..."
cat > dist/.htaccess << EOF
# Apache configuration for Self-Optimizing Frontend App

# Enable compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Set cache headers
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
    ExpiresByType application/font-woff "access plus 1 year"
    ExpiresByType application/font-woff2 "access plus 1 year"
</IfModule>

# Security headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set Permissions-Policy "geolocation=(), microphone=(), camera=()"
</IfModule>

# Service Worker
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteRule ^sw\.js$ /sw.js [L]
</IfModule>
EOF

# Create robots.txt
print_status "Creating robots.txt..."
cat > dist/robots.txt << EOF
User-agent: *
Allow: /

# Sitemap
Sitemap: https://your-domain.com/sitemap.xml
EOF

# Create sitemap.xml
print_status "Creating sitemap.xml..."
cat > dist/sitemap.xml << EOF
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://your-domain.com/</loc>
    <lastmod>$(date -u +%Y-%m-%d)</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
EOF

# Final validation
print_status "Running final validation..."
total_size=$(du -sh dist | cut -f1)
file_count=$(find dist -type f | wc -l)

print_success "Production build completed successfully!"
print_success "Build size: $total_size"
print_success "File count: $file_count"
print_success "Build directory: dist/"

# Display next steps
echo ""
print_status "Next steps:"
echo "1. Test the build locally: npm run preview"
echo "2. Deploy the 'dist' directory to your web server"
echo "3. Configure your web server to serve the static files"
echo "4. Set up monitoring and analytics (if needed)"
echo "5. Configure CDN (if needed)"

print_success "Production build process completed! 🎉"
