// Mock API for Production Monitoring Testing
// This file provides a mock API endpoint for testing production monitoring in development

class MockAPI {
    constructor() {
        this.metrics = [];
        this.endpoints = {
            '/api/metrics': this.handleMetrics.bind(this),
            '/api/health': this.handleHealth.bind(this),
            '/api/analytics': this.handleAnalytics.bind(this)
        };
        
        this.init();
    }
    
    init() {
        // Only initialize in development
        if (this.isDevelopment()) {
            this.setupMockServer();
            console.log('Mock API server initialized for development');
        }
    }
    
    isDevelopment() {
        return window.location.hostname === 'localhost' || 
               window.location.hostname.includes('127.0.0.1') ||
               window.location.hostname.includes('dev');
    }
    
    setupMockServer() {
        // Override fetch to intercept API calls
        const originalFetch = window.fetch;
        
        window.fetch = async (url, options = {}) => {
            const urlObj = new URL(url, window.location.origin);
            const pathname = urlObj.pathname;
            
            if (this.endpoints[pathname]) {
                return this.endpoints[pathname](options);
            }
            
            // Fall back to original fetch
            return originalFetch(url, options);
        };
    }
    
    async handleMetrics(options) {
        if (options.method === 'POST') {
            try {
                const data = JSON.parse(options.body);
                this.metrics.push({
                    ...data,
                    receivedAt: Date.now()
                });
                
                console.log('📊 Metrics received:', data);
                
                return new Response(JSON.stringify({
                    success: true,
                    message: 'Metrics received successfully',
                    timestamp: Date.now()
                }), {
                    status: 200,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
            } catch (error) {
                console.error('Error processing metrics:', error);
                
                return new Response(JSON.stringify({
                    success: false,
                    error: 'Invalid JSON data'
                }), {
                    status: 400,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
            }
        } else if (options.method === 'GET') {
            // Return stored metrics
            return new Response(JSON.stringify({
                success: true,
                metrics: this.metrics.slice(-100), // Last 100 metrics
                total: this.metrics.length
            }), {
                status: 200,
                headers: {
                    'Content-Type': 'application/json'
                }
            });
        }
        
        return new Response(JSON.stringify({
            success: false,
            error: 'Method not allowed'
        }), {
            status: 405,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }
    
    async handleHealth(options) {
        return new Response(JSON.stringify({
            success: true,
            status: 'healthy',
            timestamp: Date.now(),
            uptime: Date.now() - this.startTime,
            metrics: {
                total: this.metrics.length,
                lastReceived: this.metrics.length > 0 ? this.metrics[this.metrics.length - 1].timestamp : null
            }
        }), {
            status: 200,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }
    
    async handleAnalytics(options) {
        if (options.method === 'POST') {
            try {
                const data = JSON.parse(options.body);
                console.log('📈 Analytics data received:', data);
                
                return new Response(JSON.stringify({
                    success: true,
                    message: 'Analytics data received successfully',
                    timestamp: Date.now()
                }), {
                    status: 200,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
            } catch (error) {
                console.error('Error processing analytics:', error);
                
                return new Response(JSON.stringify({
                    success: false,
                    error: 'Invalid JSON data'
                }), {
                    status: 400,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
            }
        }
        
        return new Response(JSON.stringify({
            success: false,
            error: 'Method not allowed'
        }), {
            status: 405,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }
    
    // Get metrics summary
    getMetricsSummary() {
        const summary = {
            total: this.metrics.length,
            lastReceived: this.metrics.length > 0 ? this.metrics[this.metrics.length - 1].timestamp : null,
            webVitals: this.getWebVitalsSummary(),
            errors: this.getErrorsSummary(),
            sessions: this.getSessionsSummary()
        };
        
        return summary;
    }
    
    getWebVitalsSummary() {
        const webVitals = this.metrics
            .filter(m => m.metrics && m.metrics.webVitals)
            .flatMap(m => m.metrics.webVitals);
        
        const summary = {};
        
        ['lcp', 'fid', 'cls', 'fcp', 'ttfb'].forEach(metric => {
            const values = webVitals
                .filter(v => v.type === metric)
                .map(v => v.value);
            
            if (values.length > 0) {
                summary[metric] = {
                    count: values.length,
                    average: values.reduce((a, b) => a + b, 0) / values.length,
                    min: Math.min(...values),
                    max: Math.max(...values),
                    latest: values[values.length - 1]
                };
            }
        });
        
        return summary;
    }
    
    getErrorsSummary() {
        const errors = this.metrics
            .filter(m => m.metrics && m.metrics.errors)
            .flatMap(m => m.metrics.errors);
        
        const summary = {
            total: errors.length,
            byType: {},
            recent: errors.slice(-10)
        };
        
        errors.forEach(error => {
            summary.byType[error.type] = (summary.byType[error.type] || 0) + 1;
        });
        
        return summary;
    }
    
    getSessionsSummary() {
        const sessions = this.metrics
            .filter(m => m.metrics && m.metrics.sessions)
            .flatMap(m => m.metrics.sessions);
        
        if (sessions.length === 0) return { total: 0 };
        
        const durations = sessions
            .filter(s => s.duration)
            .map(s => s.duration);
        
        return {
            total: sessions.length,
            averageDuration: durations.length > 0 ? durations.reduce((a, b) => a + b, 0) / durations.length : 0,
            minDuration: durations.length > 0 ? Math.min(...durations) : 0,
            maxDuration: durations.length > 0 ? Math.max(...durations) : 0
        };
    }
    
    // Clear stored metrics
    clearMetrics() {
        this.metrics = [];
        console.log('📊 Metrics cleared');
    }
    
    // Export metrics data
    exportMetrics() {
        const data = {
            exportedAt: Date.now(),
            total: this.metrics.length,
            metrics: this.metrics,
            summary: this.getMetricsSummary()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `metrics-export-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        console.log('📊 Metrics exported');
    }
}

// Initialize mock API
const mockAPI = new MockAPI();

// Make globally accessible for debugging
window.mockAPI = mockAPI;

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MockAPI;
} else {
    window.MockAPI = MockAPI;
}
