# Deployment Guide for Self-Optimizing Frontend App

This guide covers deployment options, configurations, and best practices for the Self-Optimizing Frontend App.

## Table of Contents

- [Quick Start](#quick-start)
- [Deployment Options](#deployment-options)
- [Environment Configuration](#environment-configuration)
- [CI/CD Pipeline](#cicd-pipeline)
- [Monitoring and Observability](#monitoring-and-observability)
- [Troubleshooting](#troubleshooting)

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Git
- Docker (optional)
- Platform-specific CLI tools (Netlify, Vercel, AWS CLI, etc.)

### Basic Deployment

```bash
# Install dependencies
npm install

# Build for production
npm run build:production

# Deploy to your preferred platform
npm run deploy:production
```

## Deployment Options

### 1. Static Hosting Platforms

#### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
npm run deploy:netlify
```

**Configuration:**
- Create `netlify.toml` in project root
- Set environment variables in Netlify dashboard
- Configure redirects and headers

#### Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
npm run deploy:vercel
```

**Configuration:**
- Create `vercel.json` in project root
- Set environment variables in Vercel dashboard
- Configure functions and edge cases

#### GitHub Pages

```bash
# Install GitHub CLI
npm install -g @github/cli

# Login to GitHub
gh auth login

# Deploy
npm run deploy:github
```

**Configuration:**
- Enable GitHub Pages in repository settings
- Set custom domain if needed
- Configure GitHub Actions for automatic deployment

### 2. Container Deployment

#### Docker

```bash
# Build Docker image
npm run docker:build

# Run container
npm run docker:run

# Or use docker-compose
npm run docker:prod
```

**Configuration:**
- `Dockerfile` for multi-stage builds
- `docker-compose.yml` for orchestration
- Environment-specific configurations

#### Kubernetes

```bash
# Apply Kubernetes manifests
kubectl apply -f k8s/

# Check deployment status
kubectl get pods -l app=self-optimizing-app
```

**Configuration:**
- Kubernetes manifests in `k8s/` directory
- ConfigMaps for environment variables
- Services and Ingress for networking

### 3. Cloud Platforms

#### AWS

```bash
# Install AWS CLI
npm install -g aws-cli

# Configure AWS credentials
aws configure

# Deploy
npm run deploy:aws
```

**Services:**
- S3 for static hosting
- CloudFront for CDN
- Route 53 for DNS
- Lambda for serverless functions

#### Google Cloud Platform

```bash
# Install Google Cloud SDK
npm install -g @google-cloud/cli

# Login to GCP
gcloud auth login

# Deploy
gcloud app deploy
```

**Services:**
- App Engine for hosting
- Cloud Storage for static files
- Cloud CDN for performance
- Cloud Monitoring for observability

## Environment Configuration

### Environment Variables

Create environment-specific files:

```bash
# Development
.env.development

# Staging
.env.staging

# Production
.env.production
```

### Build Configuration

The app uses Vite for building with environment-specific configurations:

```javascript
// vite.config.js
export default defineConfig(({ command, mode }) => {
  const isProduction = mode === 'production'
  
  return {
    // Environment-specific settings
    build: {
      minify: isProduction,
      sourcemap: !isProduction
    }
  }
})
```

### Feature Flags

Control features based on environment:

```javascript
// Feature flags
const features = {
  enableAnalytics: process.env.NODE_ENV === 'production',
  enableDebugMode: process.env.NODE_ENV === 'development',
  enableMonitoring: process.env.NODE_ENV === 'production'
}
```

## CI/CD Pipeline

### GitHub Actions

The project includes a comprehensive GitHub Actions workflow:

```yaml
# .github/workflows/deploy.yml
name: Deploy Self-Optimizing Frontend App

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]
```

**Pipeline Stages:**
1. **Build and Test** - Linting, testing, building
2. **Deploy to Staging** - Automatic deployment on develop branch
3. **Deploy to Production** - Automatic deployment on main branch
4. **Performance Testing** - Lighthouse CI integration
5. **Security Scanning** - Vulnerability scanning
6. **Docker Build** - Container image creation
7. **Release Management** - Automated releases

### Required Secrets

Configure these secrets in your GitHub repository:

```bash
# Netlify
NETLIFY_AUTH_TOKEN
NETLIFY_STAGING_SITE_ID
NETLIFY_PRODUCTION_SITE_ID

# Vercel
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_STAGING_PROJECT_ID
VERCEL_PRODUCTION_PROJECT_ID

# GitHub
GITHUB_TOKEN

# Monitoring
LHCI_GITHUB_APP_TOKEN
SLACK_WEBHOOK_URL

# Custom domains
CUSTOM_DOMAIN
STAGING_URL
PRODUCTION_URL
```

### Local Testing

Test the CI/CD pipeline locally:

```bash
# Run the same commands as CI
npm run lint
npm run test
npm run build:production
npm run analyze
npm run lighthouse
```

## Monitoring and Observability

### Performance Monitoring

The app includes built-in performance monitoring:

```javascript
// Production monitoring
const monitor = new ProductionMonitor({
  endpoint: '/api/metrics',
  enableWebVitals: true,
  enableErrorTracking: true
})
```

### Prometheus and Grafana

Start monitoring stack:

```bash
# Start monitoring services
npm run monitoring:start

# Access Grafana
open http://localhost:3001

# Access Prometheus
open http://localhost:9090
```

### Log Aggregation

ELK stack for log management:

```bash
# Start logging services
docker-compose --profile logging up -d

# Access Kibana
open http://localhost:5601
```

### Health Checks

The app provides health check endpoints:

```bash
# Application health
curl http://localhost:3000/health

# Metrics endpoint
curl http://localhost:3000/metrics
```

## Troubleshooting

### Common Issues

#### Build Failures

```bash
# Clear cache and reinstall
npm run clean:all
npm install
npm run build:production
```

#### Deployment Failures

```bash
# Check logs
npm run deploy:production -- --verbose

# Test locally first
npm run preview
```

#### Performance Issues

```bash
# Run performance analysis
npm run analyze
npm run lighthouse

# Check monitoring dashboard
npm run monitoring:start
```

### Debug Mode

Enable debug mode for troubleshooting:

```bash
# Set debug environment
export DEBUG=true
export NODE_ENV=development

# Run with debug logging
npm run dev
```

### Logs and Monitoring

Access logs and monitoring:

```bash
# Application logs
docker logs self-optimizing-app

# Monitoring dashboard
open http://localhost:3001

# Prometheus metrics
open http://localhost:9090
```

## Best Practices

### Security

- Use HTTPS in production
- Implement Content Security Policy
- Regular security updates
- Environment variable protection

### Performance

- Enable compression
- Use CDN for static assets
- Implement caching strategies
- Monitor Core Web Vitals

### Reliability

- Health checks and monitoring
- Graceful error handling
- Circuit breakers
- Backup and recovery

### Scalability

- Horizontal scaling
- Load balancing
- Database optimization
- Caching layers

## Support

For deployment issues:

1. Check the troubleshooting section
2. Review logs and monitoring
3. Test in staging environment
4. Contact the development team

## Additional Resources

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [Kubernetes Deployment](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/)
- [Monitoring Best Practices](https://prometheus.io/docs/practices/)
