// Advanced Performance Monitoring System
// Enhanced monitoring with real-time analytics, performance insights, and predictive analytics

class AdvancedPerformanceMonitor {
    constructor(config = {}) {
        this.config = {
            // Advanced monitoring configuration
            enableRealTimeAnalytics: true,
            enablePredictiveAnalytics: true,
            enablePerformanceInsights: true,
            enableUserBehaviorTracking: true,
            enableResourceOptimization: true,
            enablePerformanceBudget: true,
            
            // Real-time configuration
            realTimeInterval: 5000, // 5 seconds
            analyticsInterval: 10000, // 10 seconds
            insightsInterval: 30000, // 30 seconds
            
            // Performance budget thresholds
            budget: {
                js: 300000, // 300KB
                css: 50000,  // 50KB
                images: 1000000, // 1MB
                fonts: 100000, // 100KB
                total: 2000000 // 2MB
            },
            
            // Performance insights thresholds
            insights: {
                slowQueries: 1000, // 1s
                largeResources: 100000, // 100KB
                highMemoryUsage: 50000000, // 50MB
                slowRendering: 16 // 16ms (60fps)
            },
            
            // Predictive analytics
            prediction: {
                enableTrendAnalysis: true,
                enableAnomalyDetection: true,
                enablePerformanceForecasting: true,
                lookbackPeriod: 24 * 60 * 60 * 1000 // 24 hours
            },
            
            ...config
        };
        
        this.analytics = {
            realTime: {
                performance: {},
                users: {},
                resources: {},
                errors: {}
            },
            historical: {
                performance: [],
                trends: [],
                anomalies: [],
                forecasts: []
            },
            insights: {
                recommendations: [],
                alerts: [],
                optimizations: []
            }
        };
        
        this.performanceBudget = {
            current: {
                js: 0,
                css: 0,
                images: 0,
                fonts: 0,
                total: 0
            },
            violations: []
        };
        
        this.userBehavior = {
            sessions: new Map(),
            interactions: [],
            patterns: {},
            conversions: []
        };
        
        this.init();
    }
    
    init() {
        this.setupRealTimeMonitoring();
        this.setupPerformanceBudget();
        this.setupUserBehaviorTracking();
        this.setupPredictiveAnalytics();
        this.setupPerformanceInsights();
        
        console.log('🚀 Advanced Performance Monitor initialized');
    }
    
    // Real-time monitoring
    setupRealTimeMonitoring() {
        if (!this.config.enableRealTimeAnalytics) return;
        
        setInterval(() => {
            this.collectRealTimeMetrics();
            this.updateRealTimeAnalytics();
        }, this.config.realTimeInterval);
    }
    
    collectRealTimeMetrics() {
        // Collect current performance metrics
        const metrics = {
            timestamp: Date.now(),
            performance: this.getCurrentPerformanceMetrics(),
            resources: this.getResourceMetrics(),
            user: this.getUserMetrics(),
            errors: this.getErrorMetrics()
        };
        
        this.analytics.realTime = metrics;
        this.analytics.historical.performance.push(metrics);
        
        // Keep only recent data
        if (this.analytics.historical.performance.length > 1000) {
            this.analytics.historical.performance = this.analytics.historical.performance.slice(-500);
        }
    }
    
    getCurrentPerformanceMetrics() {
        const navigation = performance.getEntriesByType('navigation')[0];
        const paint = performance.getEntriesByType('paint');
        
        return {
            loadTime: navigation ? navigation.loadEventEnd - navigation.loadEventStart : 0,
            domContentLoaded: navigation ? navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart : 0,
            firstPaint: paint.find(p => p.name === 'first-paint')?.startTime || 0,
            firstContentfulPaint: paint.find(p => p.name === 'first-contentful-paint')?.startTime || 0,
            memory: performance.memory ? {
                used: performance.memory.usedJSHeapSize,
                total: performance.memory.totalJSHeapSize,
                limit: performance.memory.jsHeapSizeLimit
            } : null,
            timing: navigation ? {
                dns: navigation.domainLookupEnd - navigation.domainLookupStart,
                tcp: navigation.connectEnd - navigation.connectStart,
                request: navigation.responseStart - navigation.requestStart,
                response: navigation.responseEnd - navigation.responseStart,
                processing: navigation.domComplete - navigation.domLoading,
                load: navigation.loadEventEnd - navigation.loadEventStart
            } : null
        };
    }
    
    getResourceMetrics() {
        const resources = performance.getEntriesByType('resource');
        const resourceTypes = {
            script: 0,
            stylesheet: 0,
            image: 0,
            font: 0,
            other: 0
        };
        
        let totalSize = 0;
        
        resources.forEach(resource => {
            const size = resource.transferSize || 0;
            totalSize += size;
            
            if (resource.name.includes('.js')) resourceTypes.script += size;
            else if (resource.name.includes('.css')) resourceTypes.stylesheet += size;
            else if (resource.name.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) resourceTypes.image += size;
            else if (resource.name.match(/\.(woff|woff2|ttf|otf)$/)) resourceTypes.font += size;
            else resourceTypes.other += size;
        });
        
        return {
            total: totalSize,
            count: resources.length,
            types: resourceTypes,
            slowest: resources
                .filter(r => r.duration > 1000)
                .sort((a, b) => b.duration - a.duration)
                .slice(0, 5)
                .map(r => ({
                    name: r.name,
                    duration: r.duration,
                    size: r.transferSize || 0
                }))
        };
    }
    
    getUserMetrics() {
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        
        return {
            connection: connection ? {
                effectiveType: connection.effectiveType,
                downlink: connection.downlink,
                rtt: connection.rtt,
                saveData: connection.saveData
            } : null,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight
            },
            device: {
                userAgent: navigator.userAgent,
                platform: navigator.platform,
                language: navigator.language
            }
        };
    }
    
    getErrorMetrics() {
        return {
            jsErrors: window.jsErrors || [],
            networkErrors: window.networkErrors || [],
            resourceErrors: window.resourceErrors || []
        };
    }
    
    // Performance budget monitoring
    setupPerformanceBudget() {
        if (!this.config.enablePerformanceBudget) return;
        
        // Monitor resource loading
        const observer = new PerformanceObserver((list) => {
            list.getEntries().forEach(entry => {
                this.updatePerformanceBudget(entry);
            });
        });
        
        observer.observe({ entryTypes: ['resource'] });
        
        // Check budget violations
        setInterval(() => {
            this.checkPerformanceBudget();
        }, 10000);
    }
    
    updatePerformanceBudget(entry) {
        const size = entry.transferSize || 0;
        this.performanceBudget.current.total += size;
        
        if (entry.name.includes('.js')) {
            this.performanceBudget.current.js += size;
        } else if (entry.name.includes('.css')) {
            this.performanceBudget.current.css += size;
        } else if (entry.name.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) {
            this.performanceBudget.current.images += size;
        } else if (entry.name.match(/\.(woff|woff2|ttf|otf)$/)) {
            this.performanceBudget.current.fonts += size;
        }
    }
    
    checkPerformanceBudget() {
        const budget = this.config.budget;
        const current = this.performanceBudget.current;
        
        Object.keys(budget).forEach(type => {
            if (current[type] > budget[type]) {
                const violation = {
                    type,
                    current: current[type],
                    budget: budget[type],
                    excess: current[type] - budget[type],
                    timestamp: Date.now()
                };
                
                this.performanceBudget.violations.push(violation);
                this.generateBudgetAlert(violation);
            }
        });
    }
    
    generateBudgetAlert(violation) {
        const alert = {
            type: 'performance_budget',
            severity: 'warning',
            message: `Performance budget exceeded for ${violation.type}: ${(violation.current / 1024).toFixed(1)}KB (budget: ${(violation.budget / 1024).toFixed(1)}KB)`,
            data: violation,
            timestamp: Date.now()
        };
        
        this.analytics.insights.alerts.push(alert);
        console.warn('🚨 Performance Budget Alert:', alert.message);
    }
    
    // User behavior tracking
    setupUserBehaviorTracking() {
        if (!this.config.enableUserBehaviorTracking) return;
        
        // Track user interactions
        document.addEventListener('click', (e) => {
            this.trackUserInteraction('click', {
                element: e.target.tagName,
                id: e.target.id,
                class: e.target.className,
                x: e.clientX,
                y: e.clientY
            });
        });
        
        document.addEventListener('scroll', (e) => {
            this.trackUserInteraction('scroll', {
                scrollY: window.scrollY,
                scrollX: window.scrollX
            });
        });
        
        // Track page visibility
        document.addEventListener('visibilitychange', () => {
            this.trackUserInteraction('visibility', {
                hidden: document.hidden,
                timestamp: Date.now()
            });
        });
        
        // Track session
        this.trackSession();
    }
    
    trackUserInteraction(type, data) {
        const interaction = {
            type,
            data,
            timestamp: Date.now(),
            sessionId: this.getCurrentSessionId()
        };
        
        this.userBehavior.interactions.push(interaction);
        
        // Keep only recent interactions
        if (this.userBehavior.interactions.length > 1000) {
            this.userBehavior.interactions = this.userBehavior.interactions.slice(-500);
        }
    }
    
    trackSession() {
        const sessionId = this.getCurrentSessionId();
        const session = {
            id: sessionId,
            startTime: Date.now(),
            interactions: 0,
            duration: 0,
            pages: [window.location.pathname]
        };
        
        this.userBehavior.sessions.set(sessionId, session);
        
        // Update session on page unload
        window.addEventListener('beforeunload', () => {
            session.duration = Date.now() - session.startTime;
            session.interactions = this.userBehavior.interactions.filter(i => i.sessionId === sessionId).length;
        });
    }
    
    getCurrentSessionId() {
        let sessionId = sessionStorage.getItem('performance_session_id');
        if (!sessionId) {
            sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            sessionStorage.setItem('performance_session_id', sessionId);
        }
        return sessionId;
    }
    
    // Predictive analytics
    setupPredictiveAnalytics() {
        if (!this.config.enablePredictiveAnalytics) return;
        
        setInterval(() => {
            this.runPredictiveAnalytics();
        }, this.config.analyticsInterval);
    }
    
    runPredictiveAnalytics() {
        if (this.config.prediction.enableTrendAnalysis) {
            this.analyzeTrends();
        }
        
        if (this.config.prediction.enableAnomalyDetection) {
            this.detectAnomalies();
        }
        
        if (this.config.prediction.enablePerformanceForecasting) {
            this.forecastPerformance();
        }
    }
    
    analyzeTrends() {
        const performance = this.analytics.historical.performance;
        if (performance.length < 10) return;
        
        const recent = performance.slice(-10);
        const trends = {
            loadTime: this.calculateTrend(recent.map(p => p.performance.loadTime)),
            memoryUsage: this.calculateTrend(recent.map(p => p.performance.memory?.used || 0)),
            resourceCount: this.calculateTrend(recent.map(p => p.resources.count))
        };
        
        this.analytics.historical.trends.push({
            timestamp: Date.now(),
            trends
        });
    }
    
    calculateTrend(values) {
        if (values.length < 2) return 0;
        
        const n = values.length;
        const sumX = (n * (n - 1)) / 2;
        const sumY = values.reduce((a, b) => a + b, 0);
        const sumXY = values.reduce((sum, y, x) => sum + x * y, 0);
        const sumXX = (n * (n - 1) * (2 * n - 1)) / 6;
        
        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
        return slope;
    }
    
    detectAnomalies() {
        const performance = this.analytics.historical.performance;
        if (performance.length < 20) return;
        
        const recent = performance.slice(-20);
        const loadTimes = recent.map(p => p.performance.loadTime);
        const mean = loadTimes.reduce((a, b) => a + b, 0) / loadTimes.length;
        const variance = loadTimes.reduce((sum, time) => sum + Math.pow(time - mean, 2), 0) / loadTimes.length;
        const stdDev = Math.sqrt(variance);
        
        const threshold = mean + (2 * stdDev);
        
        recent.forEach((metric, index) => {
            if (metric.performance.loadTime > threshold) {
                const anomaly = {
                    type: 'performance_anomaly',
                    metric: 'loadTime',
                    value: metric.performance.loadTime,
                    threshold,
                    timestamp: metric.timestamp,
                    severity: metric.performance.loadTime > mean + (3 * stdDev) ? 'critical' : 'warning'
                };
                
                this.analytics.historical.anomalies.push(anomaly);
                console.warn('🚨 Performance Anomaly Detected:', anomaly);
            }
        });
    }
    
    forecastPerformance() {
        const performance = this.analytics.historical.performance;
        if (performance.length < 10) return;
        
        const recent = performance.slice(-10);
        const loadTimes = recent.map(p => p.performance.loadTime);
        const trend = this.calculateTrend(loadTimes);
        
        const forecast = {
            timestamp: Date.now(),
            predictedLoadTime: loadTimes[loadTimes.length - 1] + (trend * 5), // 5 intervals ahead
            confidence: Math.max(0, 1 - Math.abs(trend) / 1000), // Confidence based on trend stability
            trend
        };
        
        this.analytics.historical.forecasts.push(forecast);
    }
    
    // Performance insights
    setupPerformanceInsights() {
        if (!this.config.enablePerformanceInsights) return;
        
        setInterval(() => {
            this.generatePerformanceInsights();
        }, this.config.insightsInterval);
    }
    
    generatePerformanceInsights() {
        this.analyzePerformancePatterns();
        this.generateRecommendations();
        this.identifyOptimizations();
    }
    
    analyzePerformancePatterns() {
        const performance = this.analytics.historical.performance;
        if (performance.length < 5) return;
        
        const recent = performance.slice(-5);
        const avgLoadTime = recent.reduce((sum, p) => sum + p.performance.loadTime, 0) / recent.length;
        const avgMemoryUsage = recent.reduce((sum, p) => sum + (p.performance.memory?.used || 0), 0) / recent.length;
        
        // Identify patterns
        const patterns = {
            slowLoadTimes: avgLoadTime > this.config.insights.slowQueries,
            highMemoryUsage: avgMemoryUsage > this.config.insights.highMemoryUsage,
            resourceHeavy: recent.some(p => p.resources.total > this.config.insights.largeResources)
        };
        
        this.userBehavior.patterns = patterns;
    }
    
    generateRecommendations() {
        const recommendations = [];
        const patterns = this.userBehavior.patterns;
        
        if (patterns.slowLoadTimes) {
            recommendations.push({
                type: 'performance',
                priority: 'high',
                title: 'Optimize Load Times',
                description: 'Consider implementing code splitting, lazy loading, or resource optimization',
                impact: 'high'
            });
        }
        
        if (patterns.highMemoryUsage) {
            recommendations.push({
                type: 'memory',
                priority: 'medium',
                title: 'Reduce Memory Usage',
                description: 'Consider implementing memory management strategies or reducing resource consumption',
                impact: 'medium'
            });
        }
        
        if (patterns.resourceHeavy) {
            recommendations.push({
                type: 'resources',
                priority: 'high',
                title: 'Optimize Resources',
                description: 'Consider compressing images, minifying assets, or implementing resource optimization',
                impact: 'high'
            });
        }
        
        this.analytics.insights.recommendations = recommendations;
    }
    
    identifyOptimizations() {
        const optimizations = [];
        const resources = this.analytics.realTime.resources;
        
        if (resources.slowest.length > 0) {
            optimizations.push({
                type: 'resource_optimization',
                title: 'Optimize Slow Resources',
                resources: resources.slowest,
                potential: 'Reduce load times by optimizing slow-loading resources'
            });
        }
        
        if (this.performanceBudget.violations.length > 0) {
            optimizations.push({
                type: 'budget_optimization',
                title: 'Address Budget Violations',
                violations: this.performanceBudget.violations.slice(-5),
                potential: 'Reduce bundle sizes to meet performance budget'
            });
        }
        
        this.analytics.insights.optimizations = optimizations;
    }
    
    // Public API
    getAnalytics() {
        return {
            realTime: this.analytics.realTime,
            historical: this.analytics.historical,
            insights: this.analytics.insights,
            performanceBudget: this.performanceBudget,
            userBehavior: {
                sessions: Array.from(this.userBehavior.sessions.values()),
                interactions: this.userBehavior.interactions.slice(-100),
                patterns: this.userBehavior.patterns
            }
        };
    }
    
    getPerformanceScore() {
        const performance = this.analytics.realTime.performance;
        if (!performance) return 0;
        
        let score = 100;
        
        // Deduct points for slow load times
        if (performance.loadTime > 3000) score -= 30;
        else if (performance.loadTime > 2000) score -= 20;
        else if (performance.loadTime > 1000) score -= 10;
        
        // Deduct points for high memory usage
        if (performance.memory && performance.memory.used > 50000000) score -= 20;
        else if (performance.memory && performance.memory.used > 30000000) score -= 10;
        
        // Deduct points for budget violations
        score -= this.performanceBudget.violations.length * 5;
        
        return Math.max(0, score);
    }
    
    exportData() {
        return {
            timestamp: Date.now(),
            analytics: this.getAnalytics(),
            performanceScore: this.getPerformanceScore(),
            config: this.config
        };
    }
}

// Initialize advanced performance monitor
window.AdvancedPerformanceMonitor = AdvancedPerformanceMonitor;

// Auto-initialize if in production
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    window.advancedPerformanceMonitor = new AdvancedPerformanceMonitor();
}

console.log('📊 Advanced Performance Monitor loaded');
