// Deployment Configuration for Self-Optimizing Frontend App
// This file contains deployment-specific configurations

export const deploymentConfig = {
  // Environment configurations
  environments: {
    development: {
      name: 'Development',
      baseUrl: 'http://localhost:3000',
      apiUrl: 'http://localhost:3001',
      cdnUrl: '',
      enableSourceMaps: true,
      enableHotReload: true,
      enableDebugMode: true,
      enableAnalytics: false,
      enableErrorReporting: false,
      cacheStrategy: 'network-first',
      serviceWorkerEnabled: false
    },
    
    staging: {
      name: 'Staging',
      baseUrl: 'https://staging.your-domain.com',
      apiUrl: 'https://staging-api.your-domain.com',
      cdnUrl: 'https://staging-cdn.your-domain.com',
      enableSourceMaps: true,
      enableHotReload: false,
      enableDebugMode: true,
      enableAnalytics: false,
      enableErrorReporting: true,
      cacheStrategy: 'stale-while-revalidate',
      serviceWorkerEnabled: true
    },
    
    production: {
      name: 'Production',
      baseUrl: 'https://your-domain.com',
      apiUrl: 'https://api.your-domain.com',
      cdnUrl: 'https://cdn.your-domain.com',
      enableSourceMaps: false,
      enableHotReload: false,
      enableDebugMode: false,
      enableAnalytics: true,
      enableErrorReporting: true,
      cacheStrategy: 'cache-first',
      serviceWorkerEnabled: true
    }
  },

  // Build configurations
  build: {
    // Output directory
    outDir: 'dist',
    
    // Asset directory
    assetsDir: 'assets',
    
    // Source maps
    sourcemap: {
      development: true,
      staging: true,
      production: false
    },
    
    // Minification
    minify: {
      development: false,
      staging: true,
      production: true
    },
    
    // Chunk splitting
    chunkSplitting: {
      development: false,
      staging: true,
      production: true
    },
    
    // Tree shaking
    treeShaking: {
      development: false,
      staging: true,
      production: true
    }
  },

  // Server configurations
  server: {
    // Development server
    development: {
      port: 3000,
      host: 'localhost',
      open: true,
      cors: true
    },
    
    // Preview server
    preview: {
      port: 4173,
      host: 'localhost',
      open: true
    }
  },

  // CDN configurations
  cdn: {
    enabled: {
      development: false,
      staging: false,
      production: true
    },
    
    providers: {
      cloudflare: {
        name: 'Cloudflare',
        baseUrl: 'https://cdn.your-domain.com',
        zones: ['your-zone-id']
      },
      
      aws: {
        name: 'AWS CloudFront',
        baseUrl: 'https://d1234567890.cloudfront.net',
        distributionId: 'E1234567890'
      },
      
      netlify: {
        name: 'Netlify',
        baseUrl: 'https://your-app.netlify.app',
        siteId: 'your-site-id'
      }
    }
  },

  // Monitoring configurations
  monitoring: {
    // Performance monitoring
    performance: {
      enabled: {
        development: false,
        staging: true,
        production: true
      },
      
      providers: {
        webVitals: {
          enabled: true,
          config: {
            reportAllChanges: false,
            reportOptions: {
              reportAllChanges: false,
              reportWebVitals: true
            }
          }
        },
        
        lighthouse: {
          enabled: true,
          config: {
            categories: ['performance', 'accessibility', 'best-practices', 'seo']
          }
        }
      }
    },
    
    // Error reporting
    errorReporting: {
      enabled: {
        development: false,
        staging: true,
        production: true
      },
      
      providers: {
        sentry: {
          enabled: true,
          dsn: 'https://your-sentry-dsn@sentry.io/project-id',
          environment: 'production',
          release: '1.0.0'
        },
        
        rollbar: {
          enabled: false,
          accessToken: 'your-rollbar-token',
          environment: 'production'
        }
      }
    },
    
    // Analytics
    analytics: {
      enabled: {
        development: false,
        staging: false,
        production: true
      },
      
      providers: {
        googleAnalytics: {
          enabled: true,
          trackingId: 'GA-XXXXXXXXX',
          config: {
            send_page_view: true,
            anonymize_ip: true
          }
        },
        
        mixpanel: {
          enabled: false,
          token: 'your-mixpanel-token'
        }
      }
    }
  },

  // Security configurations
  security: {
    // Content Security Policy
    csp: {
      enabled: {
        development: false,
        staging: true,
        production: true
      },
      
      directives: {
        'default-src': ["'self'"],
        'script-src': ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        'style-src': ["'self'", "'unsafe-inline'"],
        'img-src': ["'self'", 'data:', 'https:'],
        'font-src': ["'self'", 'https:'],
        'connect-src': ["'self'", 'https:'],
        'media-src': ["'self'"],
        'object-src': ["'none'"],
        'child-src': ["'self'"],
        'frame-src': ["'none'"],
        'worker-src': ["'self'"],
        'manifest-src': ["'self'"]
      }
    },
    
    // Security headers
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'geolocation=(), microphone=(), camera=()'
    }
  },

  // Cache configurations
  cache: {
    // Static assets cache
    static: {
      maxAge: 31536000, // 1 year
      immutable: true
    },
    
    // HTML cache
    html: {
      maxAge: 0, // No cache
      mustRevalidate: true
    },
    
    // API cache
    api: {
      maxAge: 300, // 5 minutes
      staleWhileRevalidate: 86400 // 1 day
    }
  },

  // Service Worker configurations
  serviceWorker: {
    enabled: {
      development: false,
      staging: true,
      production: true
    },
    
    config: {
      cacheName: 'self-optimizing-app-v1',
      cacheVersion: '1.0.0',
      strategies: {
        static: 'cache-first',
        api: 'network-first',
        images: 'stale-while-revalidate'
      }
    }
  },

  // Deployment targets
  targets: {
    // Static hosting
    static: {
      netlify: {
        enabled: true,
        config: {
          buildCommand: 'npm run build:production',
          publishDirectory: 'dist',
          environment: {
            NODE_VERSION: '18'
          }
        }
      },
      
      vercel: {
        enabled: true,
        config: {
          buildCommand: 'npm run build:production',
          outputDirectory: 'dist',
          framework: 'vite'
        }
      },
      
      githubPages: {
        enabled: true,
        config: {
          buildCommand: 'npm run build:production',
          outputDirectory: 'dist',
          branch: 'gh-pages'
        }
      }
    },
    
    // Traditional hosting
    traditional: {
      apache: {
        enabled: true,
        config: {
          documentRoot: '/var/www/html',
          htaccess: true
        }
      },
      
      nginx: {
        enabled: true,
        config: {
          documentRoot: '/usr/share/nginx/html',
          gzip: true,
          cache: true
        }
      }
    }
  }
}

// Helper functions
export const getEnvironmentConfig = (env = 'development') => {
  return deploymentConfig.environments[env] || deploymentConfig.environments.development
}

export const getBuildConfig = (env = 'development') => {
  return {
    ...deploymentConfig.build,
    sourcemap: deploymentConfig.build.sourcemap[env],
    minify: deploymentConfig.build.minify[env],
    chunkSplitting: deploymentConfig.build.chunkSplitting[env],
    treeShaking: deploymentConfig.build.treeShaking[env]
  }
}

export const isProduction = (env = 'development') => {
  return env === 'production'
}

export const isDevelopment = (env = 'development') => {
  return env === 'development'
}

export const isStaging = (env = 'development') => {
  return env === 'staging'
}

export default deploymentConfig
