// Production Performance Monitoring System
// This module provides comprehensive performance monitoring for production environments

class ProductionMonitor {
    constructor(config = {}) {
        this.config = {
            // Monitoring configuration
            enableWebVitals: true,
            enableResourceTiming: true,
            enableUserTiming: true,
            enableErrorTracking: true,
            enableCustomMetrics: true,
            
            // Reporting configuration
            reportInterval: 30000, // 30 seconds
            batchSize: 10,
            maxRetries: 3,
            endpoint: config.endpoint || '/api/metrics',
            
            // Data retention
            maxMetrics: 1000,
            maxErrors: 100,
            
            // Feature flags
            enableRealUserMonitoring: true,
            enableSyntheticMonitoring: false,
            enableA11yMonitoring: true,
            enableNetworkMonitoring: true,
            
            // Thresholds
            thresholds: {
                lcp: 2500, // 2.5s
                fid: 100,  // 100ms
                cls: 0.1,  // 0.1
                fcp: 1800, // 1.8s
                ttfb: 600  // 600ms
            },
            
            ...config
        };
        
        this.metrics = {
            webVitals: [],
            resourceTiming: [],
            userTiming: [],
            errors: [],
            custom: [],
            sessions: []
        };
        
        this.sessionId = this.generateSessionId();
        this.startTime = Date.now();
        this.isProduction = this.detectProduction();
        
        this.init();
    }
    
    // Initialize monitoring
    init() {
        if (!this.isProduction) {
            console.log('Production monitoring disabled in development');
            return;
        }
        
        this.setupWebVitals();
        this.setupResourceTiming();
        this.setupUserTiming();
        this.setupErrorTracking();
        this.setupCustomMetrics();
        this.setupSessionTracking();
        this.setupReporting();
        
        console.log('Production monitoring initialized');
    }
    
    // Generate unique session ID
    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    // Detect production environment
    detectProduction() {
        return window.location.hostname !== 'localhost' && 
               !window.location.hostname.includes('127.0.0.1') &&
               !window.location.hostname.includes('dev') &&
               !window.location.hostname.includes('staging');
    }
    
    // Setup Core Web Vitals monitoring
    setupWebVitals() {
        if (!this.config.enableWebVitals) return;
        
        // Largest Contentful Paint (LCP)
        if ('PerformanceObserver' in window) {
            try {
                const lcpObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    const lastEntry = entries[entries.length - 1];
                    
                    this.recordMetric('lcp', {
                        value: lastEntry.startTime,
                        element: lastEntry.element?.tagName || 'unknown',
                        url: lastEntry.url || window.location.href,
                        timestamp: Date.now(),
                        sessionId: this.sessionId
                    });
                });
                
                lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
            } catch (e) {
                console.warn('LCP monitoring not supported:', e);
            }
            
            // First Input Delay (FID)
            try {
                const fidObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        this.recordMetric('fid', {
                            value: entry.processingStart - entry.startTime,
                            eventType: entry.name,
                            timestamp: Date.now(),
                            sessionId: this.sessionId
                        });
                    });
                });
                
                fidObserver.observe({ entryTypes: ['first-input'] });
            } catch (e) {
                console.warn('FID monitoring not supported:', e);
            }
            
            // Cumulative Layout Shift (CLS)
            try {
                let clsValue = 0;
                const clsObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        if (!entry.hadRecentInput) {
                            clsValue += entry.value;
                        }
                    });
                    
                    this.recordMetric('cls', {
                        value: clsValue,
                        timestamp: Date.now(),
                        sessionId: this.sessionId
                    });
                });
                
                clsObserver.observe({ entryTypes: ['layout-shift'] });
            } catch (e) {
                console.warn('CLS monitoring not supported:', e);
            }
        }
        
        // First Contentful Paint (FCP)
        if ('PerformanceObserver' in window) {
            try {
                const fcpObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        this.recordMetric('fcp', {
                            value: entry.startTime,
                            timestamp: Date.now(),
                            sessionId: this.sessionId
                        });
                    });
                });
                
                fcpObserver.observe({ entryTypes: ['paint'] });
            } catch (e) {
                console.warn('FCP monitoring not supported:', e);
            }
        }
        
        // Time to First Byte (TTFB)
        if ('PerformanceObserver' in window) {
            try {
                const ttfbObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        if (entry.responseStart > 0) {
                            this.recordMetric('ttfb', {
                                value: entry.responseStart - entry.requestStart,
                                timestamp: Date.now(),
                                sessionId: this.sessionId
                            });
                        }
                    });
                });
                
                ttfbObserver.observe({ entryTypes: ['navigation'] });
            } catch (e) {
                console.warn('TTFB monitoring not supported:', e);
            }
        }
    }
    
    // Setup resource timing monitoring
    setupResourceTiming() {
        if (!this.config.enableResourceTiming) return;
        
        if ('PerformanceObserver' in window) {
            try {
                const resourceObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        this.recordResourceTiming(entry);
                    });
                });
                
                resourceObserver.observe({ entryTypes: ['resource'] });
            } catch (e) {
                console.warn('Resource timing monitoring not supported:', e);
            }
        }
    }
    
    // Setup user timing monitoring
    setupUserTiming() {
        if (!this.config.enableUserTiming) return;
        
        if ('PerformanceObserver' in window) {
            try {
                const userTimingObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        this.recordUserTiming(entry);
                    });
                });
                
                userTimingObserver.observe({ entryTypes: ['measure', 'mark'] });
            } catch (e) {
                console.warn('User timing monitoring not supported:', e);
            }
        }
    }
    
    // Setup error tracking
    setupErrorTracking() {
        if (!this.config.enableErrorTracking) return;
        
        // JavaScript errors
        window.addEventListener('error', (event) => {
            this.recordError({
                type: 'javascript',
                message: event.message,
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno,
                stack: event.error?.stack,
                timestamp: Date.now(),
                sessionId: this.sessionId
            });
        });
        
        // Unhandled promise rejections
        window.addEventListener('unhandledrejection', (event) => {
            this.recordError({
                type: 'promise',
                message: event.reason?.message || 'Unhandled promise rejection',
                stack: event.reason?.stack,
                timestamp: Date.now(),
                sessionId: this.sessionId
            });
        });
        
        // Resource loading errors
        window.addEventListener('error', (event) => {
            if (event.target !== window) {
                this.recordError({
                    type: 'resource',
                    message: `Failed to load ${event.target.tagName}`,
                    src: event.target.src || event.target.href,
                    timestamp: Date.now(),
                    sessionId: this.sessionId
                });
            }
        }, true);
    }
    
    // Setup custom metrics
    setupCustomMetrics() {
        if (!this.config.enableCustomMetrics) return;
        
        // Connection speed monitoring
        if ('connection' in navigator) {
            this.recordCustomMetric('connection', {
                effectiveType: navigator.connection.effectiveType,
                downlink: navigator.connection.downlink,
                rtt: navigator.connection.rtt,
                saveData: navigator.connection.saveData,
                timestamp: Date.now(),
                sessionId: this.sessionId
            });
            
            // Monitor connection changes
            navigator.connection.addEventListener('change', () => {
                this.recordCustomMetric('connection_change', {
                    effectiveType: navigator.connection.effectiveType,
                    downlink: navigator.connection.downlink,
                    rtt: navigator.connection.rtt,
                    saveData: navigator.connection.saveData,
                    timestamp: Date.now(),
                    sessionId: this.sessionId
                });
            });
        }
        
        // Memory usage monitoring
        if ('memory' in performance) {
            setInterval(() => {
                this.recordCustomMetric('memory', {
                    usedJSHeapSize: performance.memory.usedJSHeapSize,
                    totalJSHeapSize: performance.memory.totalJSHeapSize,
                    jsHeapSizeLimit: performance.memory.jsHeapSizeLimit,
                    timestamp: Date.now(),
                    sessionId: this.sessionId
                });
            }, 30000); // Every 30 seconds
        }
        
        // Viewport monitoring
        this.recordCustomMetric('viewport', {
            width: window.innerWidth,
            height: window.innerHeight,
            devicePixelRatio: window.devicePixelRatio,
            timestamp: Date.now(),
            sessionId: this.sessionId
        });
        
        // Monitor viewport changes
        window.addEventListener('resize', () => {
            this.recordCustomMetric('viewport_change', {
                width: window.innerWidth,
                height: window.innerHeight,
                devicePixelRatio: window.devicePixelRatio,
                timestamp: Date.now(),
                sessionId: this.sessionId
            });
        });
    }
    
    // Setup session tracking
    setupSessionTracking() {
        const sessionData = {
            sessionId: this.sessionId,
            startTime: this.startTime,
            userAgent: navigator.userAgent,
            language: navigator.language,
            platform: navigator.platform,
            cookieEnabled: navigator.cookieEnabled,
            onLine: navigator.onLine,
            referrer: document.referrer,
            url: window.location.href,
            timestamp: Date.now()
        };
        
        this.recordSession(sessionData);
        
        // Track page visibility changes
        document.addEventListener('visibilitychange', () => {
            this.recordCustomMetric('visibility_change', {
                hidden: document.hidden,
                visibilityState: document.visibilityState,
                timestamp: Date.now(),
                sessionId: this.sessionId
            });
        });
        
        // Track page unload
        window.addEventListener('beforeunload', () => {
            this.recordSession({
                ...sessionData,
                endTime: Date.now(),
                duration: Date.now() - this.startTime,
                timestamp: Date.now()
            });
            
            // Send final metrics
            this.sendMetrics(true);
        });
    }
    
    // Setup reporting
    setupReporting() {
        // Periodic reporting
        setInterval(() => {
            this.sendMetrics();
        }, this.config.reportInterval);
        
        // Send metrics on page unload
        window.addEventListener('beforeunload', () => {
            this.sendMetrics(true);
        });
    }
    
    // Record Web Vitals metric
    recordMetric(type, data) {
        const metric = {
            type,
            ...data,
            threshold: this.config.thresholds[type],
            passed: data.value <= this.config.thresholds[type]
        };
        
        this.metrics.webVitals.push(metric);
        
        // Keep only recent metrics
        if (this.metrics.webVitals.length > this.config.maxMetrics) {
            this.metrics.webVitals = this.metrics.webVitals.slice(-this.config.maxMetrics);
        }
        
        // Log threshold violations
        if (!metric.passed) {
            console.warn(`Performance threshold exceeded: ${type} = ${data.value}ms (threshold: ${this.config.thresholds[type]}ms)`);
        }
    }
    
    // Record resource timing
    recordResourceTiming(entry) {
        const resource = {
            name: entry.name,
            duration: entry.duration,
            transferSize: entry.transferSize,
            encodedBodySize: entry.encodedBodySize,
            decodedBodySize: entry.decodedBodySize,
            initiatorType: entry.initiatorType,
            timestamp: Date.now(),
            sessionId: this.sessionId
        };
        
        this.metrics.resourceTiming.push(resource);
        
        // Keep only recent metrics
        if (this.metrics.resourceTiming.length > this.config.maxMetrics) {
            this.metrics.resourceTiming = this.metrics.resourceTiming.slice(-this.config.maxMetrics);
        }
    }
    
    // Record user timing
    recordUserTiming(entry) {
        const timing = {
            name: entry.name,
            entryType: entry.entryType,
            startTime: entry.startTime,
            duration: entry.duration,
            timestamp: Date.now(),
            sessionId: this.sessionId
        };
        
        this.metrics.userTiming.push(timing);
        
        // Keep only recent metrics
        if (this.metrics.userTiming.length > this.config.maxMetrics) {
            this.metrics.userTiming = this.metrics.userTiming.slice(-this.config.maxMetrics);
        }
    }
    
    // Record error
    recordError(error) {
        this.metrics.errors.push(error);
        
        // Keep only recent errors
        if (this.metrics.errors.length > this.config.maxErrors) {
            this.metrics.errors = this.metrics.errors.slice(-this.config.maxErrors);
        }
        
        console.error('Error recorded:', error);
    }
    
    // Record custom metric
    recordCustomMetric(type, data) {
        const metric = {
            type,
            ...data
        };
        
        this.metrics.custom.push(metric);
        
        // Keep only recent metrics
        if (this.metrics.custom.length > this.config.maxMetrics) {
            this.metrics.custom = this.metrics.custom.slice(-this.config.maxMetrics);
        }
    }
    
    // Record session data
    recordSession(sessionData) {
        this.metrics.sessions.push(sessionData);
        
        // Keep only recent sessions
        if (this.metrics.sessions.length > 10) {
            this.metrics.sessions = this.metrics.sessions.slice(-10);
        }
    }
    
    // Send metrics to server
    async sendMetrics(isFinal = false) {
        if (!this.isProduction) return;
        
        const payload = {
            sessionId: this.sessionId,
            timestamp: Date.now(),
            isFinal,
            metrics: {
                webVitals: this.metrics.webVitals.slice(-this.config.batchSize),
                resourceTiming: this.metrics.resourceTiming.slice(-this.config.batchSize),
                userTiming: this.metrics.userTiming.slice(-this.config.batchSize),
                errors: this.metrics.errors.slice(-this.config.batchSize),
                custom: this.metrics.custom.slice(-this.config.batchSize),
                sessions: this.metrics.sessions.slice(-1)
            }
        };
        
        // Only send if we have data
        const hasData = Object.values(payload.metrics).some(metricArray => metricArray.length > 0);
        if (!hasData) return;
        
        try {
            await this.sendToServer(payload);
            
            // Clear sent metrics
            this.metrics.webVitals = this.metrics.webVitals.slice(-this.config.batchSize);
            this.metrics.resourceTiming = this.metrics.resourceTiming.slice(-this.config.batchSize);
            this.metrics.userTiming = this.metrics.userTiming.slice(-this.config.batchSize);
            this.metrics.errors = this.metrics.errors.slice(-this.config.batchSize);
            this.metrics.custom = this.metrics.custom.slice(-this.config.batchSize);
            
        } catch (error) {
            console.error('Failed to send metrics:', error);
        }
    }
    
    // Send data to server
    async sendToServer(payload) {
        const response = await fetch(this.config.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return response.json();
    }
    
    // Get current metrics summary
    getMetricsSummary() {
        const summary = {
            sessionId: this.sessionId,
            duration: Date.now() - this.startTime,
            webVitals: this.getWebVitalsSummary(),
            errors: this.metrics.errors.length,
            resources: this.metrics.resourceTiming.length,
            custom: this.metrics.custom.length
        };
        
        return summary;
    }
    
    // Get Web Vitals summary
    getWebVitalsSummary() {
        const summary = {};
        
        ['lcp', 'fid', 'cls', 'fcp', 'ttfb'].forEach(metric => {
            const values = this.metrics.webVitals
                .filter(m => m.type === metric)
                .map(m => m.value);
            
            if (values.length > 0) {
                summary[metric] = {
                    count: values.length,
                    latest: values[values.length - 1],
                    average: values.reduce((a, b) => a + b, 0) / values.length,
                    min: Math.min(...values),
                    max: Math.max(...values),
                    threshold: this.config.thresholds[metric],
                    passed: values[values.length - 1] <= this.config.thresholds[metric]
                };
            }
        });
        
        return summary;
    }
    
    // Get performance score
    getPerformanceScore() {
        const webVitals = this.getWebVitalsSummary();
        let score = 100;
        
        Object.values(webVitals).forEach(metric => {
            if (!metric.passed) {
                score -= 20; // Deduct 20 points for each failed metric
            }
        });
        
        return Math.max(0, score);
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProductionMonitor;
} else {
    window.ProductionMonitor = ProductionMonitor;
}
