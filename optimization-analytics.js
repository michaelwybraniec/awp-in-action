// Optimization Analytics System
// This module tracks and analyzes the effectiveness of all optimizations

class OptimizationAnalytics {
    constructor(config = {}) {
        this.config = {
            // Analytics configuration
            enableTracking: true,
            enableRealTimeAnalytics: true,
            enableUserBehaviorTracking: true,
            enableOptimizationEffectiveness: true,
            enableA_BTesting: true,
            
            // Data collection
            collectionInterval: 30000, // 30 seconds
            batchSize: 50,
            maxRetries: 3,
            endpoint: config.endpoint || '/api/analytics',
            
            // Data retention
            maxEvents: 10000,
            maxSessions: 1000,
            
            // Feature flags
            enableHeatmaps: true,
            enableUserJourney: true,
            enableConversionTracking: true,
            enablePerformanceCorrelation: true,
            
            // Privacy
            anonymizeData: true,
            respectDoNotTrack: true,
            
            ...config
        };
        
        this.events = [];
        this.sessions = [];
        this.optimizations = [];
        this.userBehavior = [];
        this.performanceData = [];
        
        this.sessionId = this.generateSessionId();
        this.userId = this.generateUserId();
        this.startTime = Date.now();
        
        this.init();
    }
    
    // Initialize analytics
    init() {
        if (!this.config.enableTracking) {
            console.log('Analytics tracking disabled');
            return;
        }
        
        // Check Do Not Track
        if (this.config.respectDoNotTrack && navigator.doNotTrack === '1') {
            console.log('Do Not Track enabled, analytics disabled');
            return;
        }
        
        this.setupEventTracking();
        this.setupUserBehaviorTracking();
        this.setupOptimizationTracking();
        this.setupPerformanceTracking();
        this.setupConversionTracking();
        this.setupReporting();
        
        console.log('Optimization analytics initialized');
    }
    
    // Generate unique session ID
    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    // Generate anonymous user ID
    generateUserId() {
        let userId = localStorage.getItem('analytics_user_id');
        if (!userId) {
            userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('analytics_user_id', userId);
        }
        return userId;
    }
    
    // Setup event tracking
    setupEventTracking() {
        // Track page views
        this.trackEvent('page_view', {
            url: window.location.href,
            referrer: document.referrer,
            timestamp: Date.now()
        });
        
        // Track page visibility changes
        document.addEventListener('visibilitychange', () => {
            this.trackEvent('visibility_change', {
                hidden: document.hidden,
                visibilityState: document.visibilityState,
                timestamp: Date.now()
            });
        });
        
        // Track beforeunload
        window.addEventListener('beforeunload', () => {
            this.trackEvent('page_unload', {
                duration: Date.now() - this.startTime,
                timestamp: Date.now()
            });
        });
        
        // Track clicks
        document.addEventListener('click', (event) => {
            this.trackEvent('click', {
                element: event.target.tagName,
                id: event.target.id,
                className: event.target.className,
                text: event.target.textContent?.substring(0, 100),
                x: event.clientX,
                y: event.clientY,
                timestamp: Date.now()
            });
        });
        
        // Track form interactions
        document.addEventListener('submit', (event) => {
            this.trackEvent('form_submit', {
                formId: event.target.id,
                formClass: event.target.className,
                timestamp: Date.now()
            });
        });
        
        // Track input focus
        document.addEventListener('focus', (event) => {
            if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
                this.trackEvent('input_focus', {
                    element: event.target.tagName,
                    id: event.target.id,
                    type: event.target.type,
                    timestamp: Date.now()
                });
            }
        }, true);
    }
    
    // Setup user behavior tracking
    setupUserBehaviorTracking() {
        if (!this.config.enableUserBehaviorTracking) return;
        
        // Track scroll behavior
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                this.trackUserBehavior('scroll', {
                    scrollY: window.scrollY,
                    scrollX: window.scrollX,
                    maxScrollY: document.documentElement.scrollHeight - window.innerHeight,
                    scrollPercentage: Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100),
                    timestamp: Date.now()
                });
            }, 100);
        });
        
        // Track mouse movement patterns
        let mouseTimeout;
        document.addEventListener('mousemove', (event) => {
            clearTimeout(mouseTimeout);
            mouseTimeout = setTimeout(() => {
                this.trackUserBehavior('mouse_movement', {
                    x: event.clientX,
                    y: event.clientY,
                    timestamp: Date.now()
                });
            }, 500);
        });
        
        // Track keyboard usage
        document.addEventListener('keydown', (event) => {
            this.trackUserBehavior('keyboard_usage', {
                key: event.key,
                code: event.code,
                ctrlKey: event.ctrlKey,
                altKey: event.altKey,
                shiftKey: event.shiftKey,
                timestamp: Date.now()
            });
        });
        
        // Track time on page
        setInterval(() => {
            this.trackUserBehavior('time_on_page', {
                duration: Date.now() - this.startTime,
                timestamp: Date.now()
            });
        }, 60000); // Every minute
    }
    
    // Setup optimization tracking
    setupOptimizationTracking() {
        if (!this.config.enableOptimizationEffectiveness) return;
        
        // Track connection speed changes
        if ('connection' in navigator) {
            this.trackOptimization('connection_speed', {
                effectiveType: navigator.connection.effectiveType,
                downlink: navigator.connection.downlink,
                rtt: navigator.connection.rtt,
                saveData: navigator.connection.saveData,
                timestamp: Date.now()
            });
            
            navigator.connection.addEventListener('change', () => {
                this.trackOptimization('connection_change', {
                    effectiveType: navigator.connection.effectiveType,
                    downlink: navigator.connection.downlink,
                    rtt: navigator.connection.rtt,
                    saveData: navigator.connection.saveData,
                    timestamp: Date.now()
                });
            });
        }
        
        // Track optimization application
        this.trackOptimization('optimization_applied', {
            type: 'initial_load',
            connectionSpeed: this.getConnectionSpeed(),
            optimizations: this.getActiveOptimizations(),
            timestamp: Date.now()
        });
        
        // Track feature usage
        this.trackFeatureUsage();
    }
    
    // Setup performance tracking
    setupPerformanceTracking() {
        if (!this.config.enablePerformanceCorrelation) return;
        
        // Track Core Web Vitals
        if ('PerformanceObserver' in window) {
            // LCP
            try {
                const lcpObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    const lastEntry = entries[entries.length - 1];
                    
                    this.trackPerformance('lcp', {
                        value: lastEntry.startTime,
                        element: lastEntry.element?.tagName || 'unknown',
                        timestamp: Date.now()
                    });
                });
                
                lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
            } catch (e) {
                console.warn('LCP tracking not supported:', e);
            }
            
            // FID
            try {
                const fidObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        this.trackPerformance('fid', {
                            value: entry.processingStart - entry.startTime,
                            eventType: entry.name,
                            timestamp: Date.now()
                        });
                    });
                });
                
                fidObserver.observe({ entryTypes: ['first-input'] });
            } catch (e) {
                console.warn('FID tracking not supported:', e);
            }
            
            // CLS
            try {
                let clsValue = 0;
                const clsObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        if (!entry.hadRecentInput) {
                            clsValue += entry.value;
                        }
                    });
                    
                    this.trackPerformance('cls', {
                        value: clsValue,
                        timestamp: Date.now()
                    });
                });
                
                clsObserver.observe({ entryTypes: ['layout-shift'] });
            } catch (e) {
                console.warn('CLS tracking not supported:', e);
            }
        }
        
        // Track resource loading
        if ('PerformanceObserver' in window) {
            try {
                const resourceObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        this.trackPerformance('resource_load', {
                            name: entry.name,
                            duration: entry.duration,
                            transferSize: entry.transferSize,
                            initiatorType: entry.initiatorType,
                            timestamp: Date.now()
                        });
                    });
                });
                
                resourceObserver.observe({ entryTypes: ['resource'] });
            } catch (e) {
                console.warn('Resource tracking not supported:', e);
            }
        }
    }
    
    // Setup conversion tracking
    setupConversionTracking() {
        if (!this.config.enableConversionTracking) return;
        
        // Track user goals
        this.trackConversion('session_start', {
            timestamp: Date.now()
        });
        
        // Track feature interactions
        this.trackFeatureInteraction('settings_panel_open');
        this.trackFeatureInteraction('accessibility_panel_open');
        this.trackFeatureInteraction('progressive_disclosure_change');
        this.trackFeatureInteraction('connection_speed_change');
    }
    
    // Setup reporting
    setupReporting() {
        // Periodic reporting
        setInterval(() => {
            this.sendAnalytics();
        }, this.config.collectionInterval);
        
        // Send on page unload
        window.addEventListener('beforeunload', () => {
            this.sendAnalytics(true);
        });
    }
    
    // Track event
    trackEvent(eventType, data) {
        const event = {
            type: eventType,
            sessionId: this.sessionId,
            userId: this.userId,
            timestamp: Date.now(),
            url: window.location.href,
            userAgent: navigator.userAgent,
            ...data
        };
        
        this.events.push(event);
        
        // Keep only recent events
        if (this.events.length > this.config.maxEvents) {
            this.events = this.events.slice(-this.config.maxEvents);
        }
    }
    
    // Track user behavior
    trackUserBehavior(behaviorType, data) {
        const behavior = {
            type: behaviorType,
            sessionId: this.sessionId,
            userId: this.userId,
            timestamp: Date.now(),
            ...data
        };
        
        this.userBehavior.push(behavior);
        
        // Keep only recent behavior
        if (this.userBehavior.length > this.config.maxEvents) {
            this.userBehavior = this.userBehavior.slice(-this.config.maxEvents);
        }
    }
    
    // Track optimization
    trackOptimization(optimizationType, data) {
        const optimization = {
            type: optimizationType,
            sessionId: this.sessionId,
            userId: this.userId,
            timestamp: Date.now(),
            connectionSpeed: this.getConnectionSpeed(),
            ...data
        };
        
        this.optimizations.push(optimization);
        
        // Keep only recent optimizations
        if (this.optimizations.length > this.config.maxEvents) {
            this.optimizations = this.optimizations.slice(-this.config.maxEvents);
        }
    }
    
    // Track performance
    trackPerformance(metricType, data) {
        const performance = {
            type: metricType,
            sessionId: this.sessionId,
            userId: this.userId,
            timestamp: Date.now(),
            connectionSpeed: this.getConnectionSpeed(),
            ...data
        };
        
        this.performanceData.push(performance);
        
        // Keep only recent performance data
        if (this.performanceData.length > this.config.maxEvents) {
            this.performanceData = this.performanceData.slice(-this.config.maxEvents);
        }
    }
    
    // Track conversion
    trackConversion(conversionType, data) {
        const conversion = {
            type: conversionType,
            sessionId: this.sessionId,
            userId: this.userId,
            timestamp: Date.now(),
            ...data
        };
        
        this.trackEvent('conversion', conversion);
    }
    
    // Track feature interaction
    trackFeatureInteraction(featureName) {
        this.trackEvent('feature_interaction', {
            feature: featureName,
            timestamp: Date.now()
        });
    }
    
    // Track feature usage
    trackFeatureUsage() {
        // Track which features are being used
        const features = {
            codeSplitting: this.isFeatureEnabled('codeSplitting'),
            lazyLoading: this.isFeatureEnabled('lazyLoading'),
            caching: this.isFeatureEnabled('caching'),
            serviceWorker: this.isFeatureEnabled('serviceWorker'),
            progressiveDisclosure: this.isFeatureEnabled('progressiveDisclosure'),
            accessibility: this.isFeatureEnabled('accessibility')
        };
        
        this.trackOptimization('feature_usage', {
            features: features,
            timestamp: Date.now()
        });
    }
    
    // Get connection speed
    getConnectionSpeed() {
        if ('connection' in navigator) {
            return navigator.connection.effectiveType || 'unknown';
        }
        return 'unknown';
    }
    
    // Get active optimizations
    getActiveOptimizations() {
        return {
            codeSplitting: this.isFeatureEnabled('codeSplitting'),
            lazyLoading: this.isFeatureEnabled('lazyLoading'),
            caching: this.isFeatureEnabled('caching'),
            serviceWorker: this.isFeatureEnabled('serviceWorker'),
            progressiveDisclosure: this.isFeatureEnabled('progressiveDisclosure'),
            accessibility: this.isFeatureEnabled('accessibility')
        };
    }
    
    // Check if feature is enabled
    isFeatureEnabled(featureName) {
        // This would check the actual feature state
        // For now, return a mock value
        return Math.random() > 0.5;
    }
    
    // Send analytics data
    async sendAnalytics(isFinal = false) {
        if (!this.config.enableTracking) return;
        
        const payload = {
            sessionId: this.sessionId,
            userId: this.userId,
            timestamp: Date.now(),
            isFinal,
            data: {
                events: this.events.slice(-this.config.batchSize),
                userBehavior: this.userBehavior.slice(-this.config.batchSize),
                optimizations: this.optimizations.slice(-this.config.batchSize),
                performance: this.performanceData.slice(-this.config.batchSize)
            }
        };
        
        // Only send if we have data
        const hasData = Object.values(payload.data).some(dataArray => dataArray.length > 0);
        if (!hasData) return;
        
        try {
            await this.sendToServer(payload);
            
            // Clear sent data
            this.events = this.events.slice(-this.config.batchSize);
            this.userBehavior = this.userBehavior.slice(-this.config.batchSize);
            this.optimizations = this.optimizations.slice(-this.config.batchSize);
            this.performanceData = this.performanceData.slice(-this.config.batchSize);
            
        } catch (error) {
            console.error('Failed to send analytics:', error);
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
    
    // Get analytics summary
    getAnalyticsSummary() {
        return {
            sessionId: this.sessionId,
            userId: this.userId,
            duration: Date.now() - this.startTime,
            events: this.events.length,
            userBehavior: this.userBehavior.length,
            optimizations: this.optimizations.length,
            performance: this.performanceData.length,
            connectionSpeed: this.getConnectionSpeed(),
            activeOptimizations: this.getActiveOptimizations()
        };
    }
    
    // Get optimization effectiveness
    getOptimizationEffectiveness() {
        const summary = {
            connectionSpeed: this.getConnectionSpeed(),
            optimizations: this.getActiveOptimizations(),
            performance: this.getPerformanceSummary(),
            userEngagement: this.getUserEngagementSummary(),
            conversionRate: this.getConversionRate()
        };
        
        return summary;
    }
    
    // Get performance summary
    getPerformanceSummary() {
        const lcp = this.performanceData.filter(p => p.type === 'lcp');
        const fid = this.performanceData.filter(p => p.type === 'fid');
        const cls = this.performanceData.filter(p => p.type === 'cls');
        
        return {
            lcp: lcp.length > 0 ? lcp[lcp.length - 1].value : null,
            fid: fid.length > 0 ? fid[fid.length - 1].value : null,
            cls: cls.length > 0 ? cls[cls.length - 1].value : null
        };
    }
    
    // Get user engagement summary
    getUserEngagementSummary() {
        const scrollEvents = this.userBehavior.filter(b => b.type === 'scroll');
        const clickEvents = this.events.filter(e => e.type === 'click');
        const timeOnPage = this.userBehavior.filter(b => b.type === 'time_on_page');
        
        return {
            maxScrollPercentage: scrollEvents.length > 0 ? Math.max(...scrollEvents.map(s => s.scrollPercentage)) : 0,
            clickCount: clickEvents.length,
            timeOnPage: timeOnPage.length > 0 ? timeOnPage[timeOnPage.length - 1].duration : 0
        };
    }
    
    // Get conversion rate
    getConversionRate() {
        const conversions = this.events.filter(e => e.type === 'conversion');
        const sessions = this.events.filter(e => e.type === 'page_view');
        
        return {
            conversions: conversions.length,
            sessions: sessions.length,
            rate: sessions.length > 0 ? (conversions.length / sessions.length) * 100 : 0
        };
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = OptimizationAnalytics;
} else {
    window.OptimizationAnalytics = OptimizationAnalytics;
}
