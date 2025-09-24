// Lighthouse CI configuration for Self-Optimizing Frontend App
// This configuration defines performance testing thresholds and settings

module.exports = {
  ci: {
    collect: {
      // URLs to test
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/?connection=slow',
        'http://localhost:3000/?connection=medium',
        'http://localhost:3000/?connection=fast'
      ],
      
      // Number of runs per URL
      numberOfRuns: 3,
      
      // Start server command
      startServerCommand: 'npm run preview',
      
      // Start server ready timeout
      startServerReadyTimeout: 30000,
      
      // Start server ready pattern
      startServerReadyPattern: 'Local:',
      
      // Settings for Lighthouse
      settings: {
        // Chrome flags
        chromeFlags: '--no-sandbox --disable-dev-shm-usage --disable-gpu',
        
        // Form factor
        formFactor: 'desktop',
        
        // Throttling
        throttling: {
          rttMs: 40,
          throughputKbps: 10240,
          cpuSlowdownMultiplier: 1,
          requestLatencyMs: 0,
          downloadThroughputKbps: 0,
          uploadThroughputKbps: 0
        },
        
        // Screen emulation
        screenEmulation: {
          mobile: false,
          width: 1350,
          height: 940,
          deviceScaleFactor: 1,
          disabled: false
        },
        
        // Emulated user agent
        emulatedUserAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    },
    
    // Assertions for performance thresholds
    assert: {
      // Performance assertions
      assertions: {
        // Core Web Vitals
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['error', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.9 }],
        
        // Specific metrics
        'first-contentful-paint': ['error', { maxNumericValue: 1800 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'first-meaningful-paint': ['error', { maxNumericValue: 2000 }],
        'speed-index': ['error', { maxNumericValue: 3000 }],
        'interactive': ['error', { maxNumericValue: 3500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'total-blocking-time': ['error', { maxNumericValue: 200 }],
        
        // Resource optimization
        'unused-css-rules': ['warn', { maxLength: 2 }],
        'unused-javascript': ['warn', { maxLength: 2 }],
        'render-blocking-resources': ['warn', { maxLength: 2 }],
        'unminified-css': ['error', { maxLength: 0 }],
        'unminified-javascript': ['error', { maxLength: 0 }],
        'efficient-animated-content': ['warn', { maxLength: 1 }],
        'uses-optimized-images': ['warn', { maxLength: 1 }],
        'uses-webp-images': ['warn', { maxLength: 1 }],
        'uses-text-compression': ['error', { maxLength: 0 }],
        'uses-responsive-images': ['warn', { maxLength: 1 }],
        
        // Network and caching
        'uses-long-cache-ttl': ['warn', { maxLength: 2 }],
        'total-byte-weight': ['warn', { maxNumericValue: 1600000 }], // 1.6MB
        
        // Accessibility
        'color-contrast': ['error', { maxLength: 0 }],
        'image-alt': ['error', { maxLength: 0 }],
        'label': ['error', { maxLength: 0 }],
        'link-name': ['error', { maxLength: 0 }],
        'button-name': ['error', { maxLength: 0 }],
        
        // Best practices
        'is-on-https': ['error', { maxLength: 0 }],
        'uses-http2': ['warn', { maxLength: 1 }],
        'no-vulnerable-libraries': ['error', { maxLength: 0 }],
        'csp-xss': ['warn', { maxLength: 1 }],
        
        // SEO
        'document-title': ['error', { maxLength: 0 }],
        'meta-description': ['error', { maxLength: 0 }],
        'link-text': ['error', { maxLength: 0 }],
        'hreflang': ['warn', { maxLength: 1 }],
        'canonical': ['warn', { maxLength: 1 }],
        'robots-txt': ['warn', { maxLength: 1 }],
        'structured-data': ['warn', { maxLength: 1 }]
      }
    },
    
    // Upload results to Lighthouse CI server
    upload: {
      // Target server
      target: 'temporary-public-storage',
      
      // GitHub integration
      githubAppToken: process.env.LHCI_GITHUB_APP_TOKEN,
      
      // Server URL (if using custom server)
      serverBaseUrl: process.env.LHCI_SERVER_URL,
      
      // Token for authentication
      token: process.env.LHCI_TOKEN,
      
      // Build context
      buildContext: {
        currentBranch: process.env.GITHUB_REF_NAME || 'main',
        commitHash: process.env.GITHUB_SHA,
        commitMessage: process.env.GITHUB_EVENT_HEAD_COMMIT_MESSAGE,
        author: process.env.GITHUB_ACTOR,
        avatarUrl: `https://github.com/${process.env.GITHUB_ACTOR}.png`,
        externalBuildUrl: process.env.GITHUB_SERVER_URL + '/' + process.env.GITHUB_REPOSITORY + '/actions/runs/' + process.env.GITHUB_RUN_ID
      }
    },
    
    // Server configuration (if running own server)
    server: {
      // Port for the server
      port: 9001,
      
      // Storage configuration
      storage: {
        storageMethod: 'sql',
        sqlDialect: 'sqlite',
        sqlDatabasePath: './lighthouse-ci.db'
      }
    }
  }
};
