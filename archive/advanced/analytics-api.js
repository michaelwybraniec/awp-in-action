// Mock Analytics API for Development Testing
// This module simulates a backend API for analytics data collection

class AnalyticsAPI {
    constructor() {
        this.data = {
            events: [],
            sessions: [],
            optimizations: [],
            userBehavior: [],
            performance: [],
            analytics: []
        };
        
        this.endpoints = {
            '/api/analytics': this.handleAnalytics.bind(this),
            '/api/analytics/summary': this.handleAnalyticsSummary.bind(this),
            '/api/analytics/effectiveness': this.handleEffectiveness.bind(this),
            '/api/analytics/export': this.handleExport.bind(this)
        };
        
        this.init();
    }
    
    init() {
        // Mock some initial data
        this.generateMockData();
        
        // Set up API endpoints
        this.setupEndpoints();
        
        console.log('Analytics API initialized with mock data');
    }
    
    // Generate mock data for testing
    generateMockData() {
        const now = Date.now();
        const sessionId = 'session_' + now;
        const userId = 'user_' + now;
        
        // Mock events
        for (let i = 0; i < 50; i++) {
            this.data.events.push({
                id: 'event_' + i,
                type: ['page_view', 'click', 'scroll', 'form_submit'][Math.floor(Math.random() * 4)],
                sessionId: sessionId,
                userId: userId,
                timestamp: now - (i * 1000),
                url: window.location.href,
                data: {
                    element: 'button',
                    x: Math.random() * 1000,
                    y: Math.random() * 1000
                }
            });
        }
        
        // Mock user behavior
        for (let i = 0; i < 30; i++) {
            this.data.userBehavior.push({
                id: 'behavior_' + i,
                type: ['scroll', 'mouse_movement', 'keyboard_usage', 'time_on_page'][Math.floor(Math.random() * 4)],
                sessionId: sessionId,
                userId: userId,
                timestamp: now - (i * 2000),
                data: {
                    scrollPercentage: Math.random() * 100,
                    clickCount: Math.floor(Math.random() * 20),
                    timeOnPage: Math.random() * 300000
                }
            });
        }
        
        // Mock optimizations
        for (let i = 0; i < 20; i++) {
            this.data.optimizations.push({
                id: 'optimization_' + i,
                type: ['connection_speed', 'optimization_applied', 'feature_usage'][Math.floor(Math.random() * 3)],
                sessionId: sessionId,
                userId: userId,
                timestamp: now - (i * 5000),
                connectionSpeed: ['slow-2g', '2g', '3g', '4g'][Math.floor(Math.random() * 4)],
                data: {
                    codeSplitting: Math.random() > 0.5,
                    lazyLoading: Math.random() > 0.5,
                    caching: Math.random() > 0.5,
                    serviceWorker: Math.random() > 0.5
                }
            });
        }
        
        // Mock performance data
        for (let i = 0; i < 25; i++) {
            this.data.performance.push({
                id: 'performance_' + i,
                type: ['lcp', 'fid', 'cls', 'fcp', 'resource_load'][Math.floor(Math.random() * 5)],
                sessionId: sessionId,
                userId: userId,
                timestamp: now - (i * 3000),
                connectionSpeed: ['slow-2g', '2g', '3g', '4g'][Math.floor(Math.random() * 4)],
                value: Math.random() * 5000,
                data: {
                    element: 'img',
                    duration: Math.random() * 1000,
                    transferSize: Math.random() * 1000000
                }
            });
        }
        
        // Mock analytics summary
        this.data.analytics.push({
            sessionId: sessionId,
            userId: userId,
            timestamp: now,
            summary: {
                events: this.data.events.length,
                userBehavior: this.data.userBehavior.length,
                optimizations: this.data.optimizations.length,
                performance: this.data.performance.length,
                duration: 300000,
                connectionSpeed: '4g'
            },
            effectiveness: {
                connectionSpeed: '4g',
                performance: {
                    lcp: 1200 + Math.random() * 1000,
                    fid: 50 + Math.random() * 100,
                    cls: Math.random() * 0.1,
                    fcp: 800 + Math.random() * 500
                },
                userEngagement: {
                    maxScrollPercentage: 85 + Math.random() * 15,
                    clickCount: 15 + Math.floor(Math.random() * 20),
                    timeOnPage: 180000 + Math.random() * 120000
                },
                conversionRate: {
                    conversions: 3 + Math.floor(Math.random() * 5),
                    sessions: 10 + Math.floor(Math.random() * 10),
                    rate: 15 + Math.random() * 20
                }
            }
        });
    }
    
    // Set up API endpoints
    setupEndpoints() {
        // Override fetch to intercept analytics requests
        const originalFetch = window.fetch;
        
        window.fetch = async (url, options) => {
            // Check if this is an analytics request
            if (typeof url === 'string' && url.includes('/api/analytics')) {
                return this.handleRequest(url, options);
            }
            
            // For other requests, use original fetch
            return originalFetch(url, options);
        };
    }
    
    // Handle analytics requests
    async handleRequest(url, options) {
        const endpoint = url.split('?')[0];
        const handler = this.endpoints[endpoint];
        
        if (handler) {
            try {
                const result = await handler(options);
                return new Response(JSON.stringify(result), {
                    status: 200,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
            } catch (error) {
                return new Response(JSON.stringify({ error: error.message }), {
                    status: 500,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
            }
        }
        
        return new Response(JSON.stringify({ error: 'Endpoint not found' }), {
            status: 404,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }
    
    // Handle analytics data collection
    async handleAnalytics(options) {
        if (options.method === 'POST') {
            const data = JSON.parse(options.body);
            
            // Store the analytics data
            if (data.data) {
                if (data.data.events) {
                    this.data.events.push(...data.data.events);
                }
                if (data.data.userBehavior) {
                    this.data.userBehavior.push(...data.data.userBehavior);
                }
                if (data.data.optimizations) {
                    this.data.optimizations.push(...data.data.optimizations);
                }
                if (data.data.performance) {
                    this.data.performance.push(...data.data.performance);
                }
            }
            
            // Generate analytics summary
            const summary = this.generateAnalyticsSummary(data.sessionId, data.userId);
            this.data.analytics.push(summary);
            
            return {
                success: true,
                message: 'Analytics data received',
                sessionId: data.sessionId,
                userId: data.userId,
                timestamp: Date.now()
            };
        }
        
        return {
            error: 'Method not allowed'
        };
    }
    
    // Handle analytics summary request
    async handleAnalyticsSummary(options) {
        const latest = this.data.analytics[this.data.analytics.length - 1];
        
        if (!latest) {
            return {
                error: 'No analytics data available'
            };
        }
        
        return latest;
    }
    
    // Handle effectiveness request
    async handleEffectiveness(options) {
        const latest = this.data.analytics[this.data.analytics.length - 1];
        
        if (!latest) {
            return {
                error: 'No effectiveness data available'
            };
        }
        
        return latest.effectiveness;
    }
    
    // Handle export request
    async handleExport(options) {
        return {
            events: this.data.events,
            sessions: this.data.sessions,
            optimizations: this.data.optimizations,
            userBehavior: this.data.userBehavior,
            performance: this.data.performance,
            analytics: this.data.analytics,
            exportedAt: new Date().toISOString(),
            totalRecords: this.getTotalRecords()
        };
    }
    
    // Generate analytics summary
    generateAnalyticsSummary(sessionId, userId) {
        const now = Date.now();
        const sessionEvents = this.data.events.filter(e => e.sessionId === sessionId);
        const sessionBehavior = this.data.userBehavior.filter(b => b.sessionId === sessionId);
        const sessionOptimizations = this.data.optimizations.filter(o => o.sessionId === sessionId);
        const sessionPerformance = this.data.performance.filter(p => p.sessionId === sessionId);
        
        // Calculate effectiveness metrics
        const effectiveness = {
            connectionSpeed: this.getMostRecentConnectionSpeed(sessionOptimizations),
            performance: this.calculatePerformanceMetrics(sessionPerformance),
            userEngagement: this.calculateEngagementMetrics(sessionBehavior),
            conversionRate: this.calculateConversionRate(sessionEvents)
        };
        
        return {
            sessionId: sessionId,
            userId: userId,
            timestamp: now,
            summary: {
                events: sessionEvents.length,
                userBehavior: sessionBehavior.length,
                optimizations: sessionOptimizations.length,
                performance: sessionPerformance.length,
                duration: this.calculateSessionDuration(sessionEvents),
                connectionSpeed: effectiveness.connectionSpeed
            },
            effectiveness: effectiveness
        };
    }
    
    // Get most recent connection speed
    getMostRecentConnectionSpeed(optimizations) {
        const connectionOptimizations = optimizations.filter(o => o.type === 'connection_speed');
        if (connectionOptimizations.length > 0) {
            return connectionOptimizations[connectionOptimizations.length - 1].connectionSpeed;
        }
        return '4g';
    }
    
    // Calculate performance metrics
    calculatePerformanceMetrics(performance) {
        const lcp = performance.filter(p => p.type === 'lcp');
        const fid = performance.filter(p => p.type === 'fid');
        const cls = performance.filter(p => p.type === 'cls');
        const fcp = performance.filter(p => p.type === 'fcp');
        
        return {
            lcp: lcp.length > 0 ? lcp[lcp.length - 1].value : 1200 + Math.random() * 1000,
            fid: fid.length > 0 ? fid[fid.length - 1].value : 50 + Math.random() * 100,
            cls: cls.length > 0 ? cls[cls.length - 1].value : Math.random() * 0.1,
            fcp: fcp.length > 0 ? fcp[fcp.length - 1].value : 800 + Math.random() * 500
        };
    }
    
    // Calculate engagement metrics
    calculateEngagementMetrics(behavior) {
        const scrollEvents = behavior.filter(b => b.type === 'scroll');
        const clickEvents = behavior.filter(b => b.type === 'click');
        const timeEvents = behavior.filter(b => b.type === 'time_on_page');
        
        return {
            maxScrollPercentage: scrollEvents.length > 0 ? Math.max(...scrollEvents.map(s => s.data.scrollPercentage)) : 85,
            clickCount: clickEvents.length,
            timeOnPage: timeEvents.length > 0 ? timeEvents[timeEvents.length - 1].data.timeOnPage : 180000
        };
    }
    
    // Calculate conversion rate
    calculateConversionRate(events) {
        const conversions = events.filter(e => e.type === 'conversion');
        const sessions = events.filter(e => e.type === 'page_view');
        
        return {
            conversions: conversions.length,
            sessions: sessions.length,
            rate: sessions.length > 0 ? (conversions.length / sessions.length) * 100 : 0
        };
    }
    
    // Calculate session duration
    calculateSessionDuration(events) {
        if (events.length < 2) return 0;
        
        const timestamps = events.map(e => e.timestamp);
        const min = Math.min(...timestamps);
        const max = Math.max(...timestamps);
        
        return max - min;
    }
    
    // Get total records
    getTotalRecords() {
        return {
            events: this.data.events.length,
            sessions: this.data.sessions.length,
            optimizations: this.data.optimizations.length,
            userBehavior: this.data.userBehavior.length,
            performance: this.data.performance.length,
            analytics: this.data.analytics.length
        };
    }
    
    // Get analytics data
    getData() {
        return this.data;
    }
    
    // Clear all data
    clearData() {
        this.data = {
            events: [],
            sessions: [],
            optimizations: [],
            userBehavior: [],
            performance: [],
            analytics: []
        };
        
        console.log('Analytics data cleared');
    }
    
    // Get analytics summary
    getSummary() {
        const latest = this.data.analytics[this.data.analytics.length - 1];
        return latest || null;
    }
    
    // Get effectiveness data
    getEffectiveness() {
        const latest = this.data.analytics[this.data.analytics.length - 1];
        return latest ? latest.effectiveness : null;
    }
}

// Initialize the mock API
const analyticsAPI = new AnalyticsAPI();

// Make it globally available
window.AnalyticsAPI = AnalyticsAPI;
window.analyticsAPI = analyticsAPI;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnalyticsAPI;
}
