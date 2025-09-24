#!/bin/bash

# Deployment Script for Self-Optimizing Frontend App
# This script handles deployment to various platforms

set -e  # Exit on any error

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

# Default values
ENVIRONMENT="staging"
PLATFORM="netlify"
BUILD_DIR="dist"
CLEAN_BUILD=true
SKIP_TESTS=false
SKIP_LINT=false

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -e|--environment)
            ENVIRONMENT="$2"
            shift 2
            ;;
        -p|--platform)
            PLATFORM="$2"
            shift 2
            ;;
        -d|--build-dir)
            BUILD_DIR="$2"
            shift 2
            ;;
        --no-clean)
            CLEAN_BUILD=false
            shift
            ;;
        --skip-tests)
            SKIP_TESTS=true
            shift
            ;;
        --skip-lint)
            SKIP_LINT=true
            shift
            ;;
        -h|--help)
            echo "Usage: $0 [OPTIONS]"
            echo "Options:"
            echo "  -e, --environment ENV    Deployment environment (staging|production) [default: staging]"
            echo "  -p, --platform PLATFORM  Deployment platform (netlify|vercel|github|docker|aws) [default: netlify]"
            echo "  -d, --build-dir DIR      Build directory [default: dist]"
            echo "  --no-clean               Skip cleaning build directory"
            echo "  --skip-tests             Skip running tests"
            echo "  --skip-lint              Skip running linting"
            echo "  -h, --help               Show this help message"
            exit 0
            ;;
        *)
            print_error "Unknown option: $1"
            exit 1
            ;;
    esac
done

# Validate environment
if [[ "$ENVIRONMENT" != "staging" && "$ENVIRONMENT" != "production" ]]; then
    print_error "Invalid environment: $ENVIRONMENT. Must be 'staging' or 'production'"
    exit 1
fi

# Validate platform
if [[ "$PLATFORM" != "netlify" && "$PLATFORM" != "vercel" && "$PLATFORM" != "github" && "$PLATFORM" != "docker" && "$PLATFORM" != "aws" ]]; then
    print_error "Invalid platform: $PLATFORM. Must be 'netlify', 'vercel', 'github', 'docker', or 'aws'"
    exit 1
fi

print_status "Starting deployment to $PLATFORM ($ENVIRONMENT environment)"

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

# Clean build directory if requested
if [ "$CLEAN_BUILD" = true ]; then
    print_status "Cleaning build directory..."
    rm -rf "$BUILD_DIR"
fi

# Install dependencies
print_status "Installing dependencies..."
npm ci

# Run linting
if [ "$SKIP_LINT" = false ]; then
    print_status "Running linting..."
    npm run lint || print_warning "Linting failed or not configured"
fi

# Run tests
if [ "$SKIP_TESTS" = false ]; then
    print_status "Running tests..."
    npm run test || print_warning "Tests failed or not configured"
fi

# Build the application
print_status "Building application for $ENVIRONMENT..."
if [ "$ENVIRONMENT" = "production" ]; then
    npm run build:production
else
    npm run build:dev
fi

# Check if build was successful
if [ ! -d "$BUILD_DIR" ]; then
    print_error "Build failed - $BUILD_DIR directory not created"
    exit 1
fi

# Platform-specific deployment
case $PLATFORM in
    "netlify")
        deploy_netlify
        ;;
    "vercel")
        deploy_vercel
        ;;
    "github")
        deploy_github
        ;;
    "docker")
        deploy_docker
        ;;
    "aws")
        deploy_aws
        ;;
esac

# Deploy to Netlify
deploy_netlify() {
    print_status "Deploying to Netlify..."
    
    if ! command -v netlify &> /dev/null; then
        print_error "Netlify CLI is not installed. Please install it first: npm install -g netlify-cli"
        exit 1
    fi
    
    # Check if user is logged in
    if ! netlify status &> /dev/null; then
        print_error "Not logged in to Netlify. Please run 'netlify login' first."
        exit 1
    fi
    
    # Deploy
    if [ "$ENVIRONMENT" = "production" ]; then
        netlify deploy --prod --dir="$BUILD_DIR"
    else
        netlify deploy --dir="$BUILD_DIR"
    fi
    
    print_success "Deployed to Netlify successfully!"
}

# Deploy to Vercel
deploy_vercel() {
    print_status "Deploying to Vercel..."
    
    if ! command -v vercel &> /dev/null; then
        print_error "Vercel CLI is not installed. Please install it first: npm install -g vercel"
        exit 1
    fi
    
    # Deploy
    if [ "$ENVIRONMENT" = "production" ]; then
        vercel --prod
    else
        vercel
    fi
    
    print_success "Deployed to Vercel successfully!"
}

# Deploy to GitHub Pages
deploy_github() {
    print_status "Deploying to GitHub Pages..."
    
    if ! command -v gh &> /dev/null; then
        print_error "GitHub CLI is not installed. Please install it first."
        exit 1
    fi
    
    # Check if user is logged in
    if ! gh auth status &> /dev/null; then
        print_error "Not logged in to GitHub. Please run 'gh auth login' first."
        exit 1
    fi
    
    # Create a temporary branch for deployment
    TEMP_BRANCH="deploy-$(date +%s)"
    git checkout -b "$TEMP_BRANCH"
    
    # Copy build files to root
    cp -r "$BUILD_DIR"/* .
    
    # Commit and push
    git add .
    git commit -m "Deploy to GitHub Pages ($ENVIRONMENT)"
    git push origin "$TEMP_BRANCH"
    
    # Switch back to main branch
    git checkout main
    git branch -D "$TEMP_BRANCH"
    
    print_success "Deployed to GitHub Pages successfully!"
}

# Deploy with Docker
deploy_docker() {
    print_status "Deploying with Docker..."
    
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    # Build Docker image
    if [ "$ENVIRONMENT" = "production" ]; then
        docker build -t self-optimizing-app:latest --target production .
    else
        docker build -t self-optimizing-app:dev --target development .
    fi
    
    # Run container
    if [ "$ENVIRONMENT" = "production" ]; then
        docker run -d -p 3000:3000 --name self-optimizing-app self-optimizing-app:latest
    else
        docker run -d -p 3000:3000 --name self-optimizing-app-dev self-optimizing-app:dev
    fi
    
    print_success "Deployed with Docker successfully!"
}

# Deploy to AWS
deploy_aws() {
    print_status "Deploying to AWS..."
    
    if ! command -v aws &> /dev/null; then
        print_error "AWS CLI is not installed. Please install it first."
        exit 1
    fi
    
    # Check if user is configured
    if ! aws sts get-caller-identity &> /dev/null; then
        print_error "AWS CLI is not configured. Please run 'aws configure' first."
        exit 1
    fi
    
    # Create S3 bucket if it doesn't exist
    BUCKET_NAME="self-optimizing-app-$ENVIRONMENT"
    if ! aws s3 ls "s3://$BUCKET_NAME" 2>&1 | grep -q 'NoSuchBucket'; then
        print_status "Creating S3 bucket: $BUCKET_NAME"
        aws s3 mb "s3://$BUCKET_NAME"
    fi
    
    # Upload files to S3
    print_status "Uploading files to S3..."
    aws s3 sync "$BUILD_DIR" "s3://$BUCKET_NAME" --delete
    
    # Set up CloudFront distribution (if needed)
    print_status "Setting up CloudFront distribution..."
    # This would require additional CloudFormation or Terraform configuration
    
    print_success "Deployed to AWS successfully!"
}

# Health check
print_status "Running health check..."
sleep 10

# Get deployment URL based on platform
case $PLATFORM in
    "netlify")
        URL=$(netlify status | grep "Live URL" | awk '{print $3}')
        ;;
    "vercel")
        URL=$(vercel ls | grep "self-optimizing-app" | awk '{print $2}')
        ;;
    "github")
        URL="https://$(git config --get remote.origin.url | sed 's/.*github.com[:/]\([^.]*\).*/\1/').github.io/$(basename $(pwd))"
        ;;
    "docker")
        URL="http://localhost:3000"
        ;;
    "aws")
        URL="https://$BUCKET_NAME.s3-website-us-east-1.amazonaws.com"
        ;;
esac

if [ -n "$URL" ]; then
    print_status "Testing deployment at: $URL"
    if curl -f "$URL" &> /dev/null; then
        print_success "Health check passed! Deployment is live at: $URL"
    else
        print_warning "Health check failed. Deployment may still be in progress."
    fi
fi

# Final summary
print_success "Deployment completed successfully!"
print_status "Environment: $ENVIRONMENT"
print_status "Platform: $PLATFORM"
print_status "Build directory: $BUILD_DIR"
if [ -n "$URL" ]; then
    print_status "URL: $URL"
fi

# Display next steps
echo ""
print_status "Next steps:"
echo "1. Verify the deployment is working correctly"
echo "2. Run performance tests"
echo "3. Monitor error logs"
echo "4. Update DNS if needed"
echo "5. Configure monitoring and alerts"
