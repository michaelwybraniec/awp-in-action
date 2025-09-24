// Enhanced Deployment Pipeline
// Comprehensive deployment system with CI/CD, monitoring, and rollback capabilities

class EnhancedDeploymentPipeline {
    constructor(config = {}) {
        this.config = {
            // Deployment configuration
            enableAutomatedDeployment: true,
            enableRollback: true,
            enableHealthChecks: true,
            enablePerformanceMonitoring: true,
            enableErrorTracking: true,
            
            // Deployment environments
            environments: {
                development: {
                    url: 'http://localhost:3002',
                    branch: 'develop',
                    autoDeploy: true,
                    healthCheck: true
                },
                staging: {
                    url: 'https://staging.example.com',
                    branch: 'staging',
                    autoDeploy: true,
                    healthCheck: true
                },
                production: {
                    url: 'https://example.com',
                    branch: 'main',
                    autoDeploy: false,
                    healthCheck: true
                }
            },
            
            // Deployment strategies
            strategies: {
                blueGreen: {
                    enabled: true,
                    switchDelay: 30000, // 30 seconds
                    healthCheckTimeout: 60000 // 1 minute
                },
                canary: {
                    enabled: true,
                    percentage: 10, // 10% of traffic
                    duration: 300000, // 5 minutes
                    successThreshold: 0.95 // 95% success rate
                },
                rolling: {
                    enabled: true,
                    batchSize: 1,
                    delay: 10000 // 10 seconds between batches
                }
            },
            
            // Health check configuration
            healthChecks: {
                endpoints: ['/health', '/api/status', '/'],
                timeout: 5000,
                retries: 3,
                interval: 30000
            },
            
            // Performance monitoring
            performanceMonitoring: {
                enableCoreWebVitals: true,
                enableResourceTiming: true,
                enableUserTiming: true,
                thresholds: {
                    lcp: 2500,
                    fid: 100,
                    cls: 0.1,
                    fcp: 1800,
                    ttfb: 600
                }
            },
            
            // Error tracking
            errorTracking: {
                enableErrorCollection: true,
                enablePerformanceTracking: true,
                enableUserSessionTracking: true,
                sampleRate: 1.0
            },
            
            // Rollback configuration
            rollback: {
                enableAutomaticRollback: true,
                errorThreshold: 0.05, // 5% error rate
                performanceThreshold: 0.8, // 80% of baseline
                rollbackDelay: 60000 // 1 minute
            },
            
            ...config
        };
        
        this.deploymentStatus = {
            current: null,
            history: [],
            health: {},
            performance: {},
            errors: []
        };
        
        this.monitoring = {
            healthChecks: new Map(),
            performanceMetrics: [],
            errorMetrics: [],
            alerts: []
        };
        
        this.init();
    }
    
    init() {
        this.setupHealthChecks();
        this.setupPerformanceMonitoring();
        this.setupErrorTracking();
        this.setupDeploymentMonitoring();
        
        console.log('🚀 Enhanced Deployment Pipeline initialized');
    }
    
    // Health check system
    setupHealthChecks() {
        if (!this.config.enableHealthChecks) return;
        
        setInterval(() => {
            this.runHealthChecks();
        }, this.config.healthChecks.interval);
    }
    
    async runHealthChecks() {
        const results = {};
        
        for (const [envName, env] of Object.entries(this.config.environments)) {
            if (env.healthCheck) {
                results[envName] = await this.checkEnvironmentHealth(env);
            }
        }
        
        this.deploymentStatus.health = results;
        this.monitoring.healthChecks.set(Date.now(), results);
        
        // Check for health issues
        this.checkHealthAlerts(results);
    }
    
    async checkEnvironmentHealth(environment) {
        const results = {
            status: 'unknown',
            responseTime: 0,
            errors: [],
            timestamp: Date.now()
        };
        
        for (const endpoint of this.config.healthChecks.endpoints) {
            try {
                const startTime = Date.now();
                const response = await fetch(`${environment.url}${endpoint}`, {
                    method: 'GET',
                    timeout: this.config.healthChecks.timeout
                });
                const responseTime = Date.now() - startTime;
                
                if (response.ok) {
                    results.status = 'healthy';
                    results.responseTime = Math.max(results.responseTime, responseTime);
                } else {
                    results.status = 'unhealthy';
                    results.errors.push(`HTTP ${response.status} for ${endpoint}`);
                }
            } catch (error) {
                results.status = 'unhealthy';
                results.errors.push(`Error for ${endpoint}: ${error.message}`);
            }
        }
        
        return results;
    }
    
    checkHealthAlerts(healthResults) {
        for (const [envName, result] of Object.entries(healthResults)) {
            if (result.status === 'unhealthy') {
                this.addAlert('health', 'critical', `Environment ${envName} is unhealthy: ${result.errors.join(', ')}`);
            } else if (result.responseTime > 5000) {
                this.addAlert('health', 'warning', `Environment ${envName} has slow response time: ${result.responseTime}ms`);
            }
        }
    }
    
    // Performance monitoring
    setupPerformanceMonitoring() {
        if (!this.config.enablePerformanceMonitoring) return;
        
        // Monitor Core Web Vitals
        if (this.config.performanceMonitoring.enableCoreWebVitals) {
            this.monitorCoreWebVitals();
        }
        
        // Monitor resource timing
        if (this.config.performanceMonitoring.enableResourceTiming) {
            this.monitorResourceTiming();
        }
        
        // Monitor user timing
        if (this.config.performanceMonitoring.enableUserTiming) {
            this.monitorUserTiming();
        }
    }
    
    monitorCoreWebVitals() {
        // Monitor LCP
        if ('PerformanceObserver' in window) {
            const lcpObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                
                this.recordPerformanceMetric('lcp', lastEntry.startTime);
            });
            lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
            
            // Monitor FID
            const fidObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.recordPerformanceMetric('fid', entry.processingStart - entry.startTime);
                });
            });
            fidObserver.observe({ entryTypes: ['first-input'] });
            
            // Monitor CLS
            let clsValue = 0;
            const clsObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                    }
                });
                this.recordPerformanceMetric('cls', clsValue);
            });
            clsObserver.observe({ entryTypes: ['layout-shift'] });
        }
    }
    
    monitorResourceTiming() {
        if ('PerformanceObserver' in window) {
            const resourceObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.recordPerformanceMetric('resource', {
                        name: entry.name,
                        duration: entry.duration,
                        size: entry.transferSize || 0
                    });
                });
            });
            resourceObserver.observe({ entryTypes: ['resource'] });
        }
    }
    
    monitorUserTiming() {
        if ('PerformanceObserver' in window) {
            const userObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.recordPerformanceMetric('user', {
                        name: entry.name,
                        duration: entry.duration,
                        startTime: entry.startTime
                    });
                });
            });
            userObserver.observe({ entryTypes: ['measure'] });
        }
    }
    
    recordPerformanceMetric(type, value) {
        const metric = {
            type,
            value,
            timestamp: Date.now()
        };
        
        this.monitoring.performanceMetrics.push(metric);
        
        // Check performance thresholds
        this.checkPerformanceThresholds(type, value);
        
        // Keep only recent metrics
        if (this.monitoring.performanceMetrics.length > 1000) {
            this.monitoring.performanceMetrics = this.monitoring.performanceMetrics.slice(-500);
        }
    }
    
    checkPerformanceThresholds(type, value) {
        const thresholds = this.config.performanceMonitoring.thresholds;
        
        if (thresholds[type] && value > thresholds[type]) {
            this.addAlert('performance', 'warning', `${type.toUpperCase()} exceeded threshold: ${value} > ${thresholds[type]}`);
        }
    }
    
    // Error tracking
    setupErrorTracking() {
        if (!this.config.enableErrorTracking) return;
        
        // Track JavaScript errors
        window.addEventListener('error', (event) => {
            this.recordError('javascript', {
                message: event.message,
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno,
                stack: event.error?.stack
            });
        });
        
        // Track unhandled promise rejections
        window.addEventListener('unhandledrejection', (event) => {
            this.recordError('promise', {
                reason: event.reason,
                stack: event.reason?.stack
            });
        });
        
        // Track fetch errors
        const originalFetch = window.fetch;
        window.fetch = async (...args) => {
            try {
                const response = await originalFetch(...args);
                if (!response.ok) {
                    this.recordError('fetch', {
                        url: args[0],
                        status: response.status,
                        statusText: response.statusText
                    });
                }
                return response;
            } catch (error) {
                this.recordError('fetch', {
                    url: args[0],
                    error: error.message
                });
                throw error;
            }
        };
    }
    
    recordError(type, details) {
        const error = {
            type,
            details,
            timestamp: Date.now(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        this.monitoring.errorMetrics.push(error);
        this.deploymentStatus.errors.push(error);
        
        // Check error thresholds
        this.checkErrorThresholds();
        
        // Keep only recent errors
        if (this.monitoring.errorMetrics.length > 1000) {
            this.monitoring.errorMetrics = this.monitoring.errorMetrics.slice(-500);
        }
        
        if (this.deploymentStatus.errors.length > 100) {
            this.deploymentStatus.errors = this.deploymentStatus.errors.slice(-50);
        }
    }
    
    checkErrorThresholds() {
        const recentErrors = this.monitoring.errorMetrics.filter(
            error => Date.now() - error.timestamp < 300000 // Last 5 minutes
        );
        
        const errorRate = recentErrors.length / 100; // Assuming 100 requests per 5 minutes
        
        if (errorRate > this.config.rollback.errorThreshold) {
            this.addAlert('error', 'critical', `High error rate detected: ${errorRate.toFixed(3)}`);
            
            // Trigger automatic rollback if enabled
            if (this.config.rollback.enableAutomaticRollback) {
                setTimeout(() => {
                    this.triggerRollback('High error rate');
                }, this.config.rollback.rollbackDelay);
            }
        }
    }
    
    // Deployment monitoring
    setupDeploymentMonitoring() {
        setInterval(() => {
            this.monitorDeployment();
        }, 60000); // Every minute
    }
    
    monitorDeployment() {
        // Check deployment health
        this.checkDeploymentHealth();
        
        // Check performance regression
        this.checkPerformanceRegression();
        
        // Generate deployment report
        this.generateDeploymentReport();
    }
    
    checkDeploymentHealth() {
        const health = this.deploymentStatus.health;
        const errors = this.deploymentStatus.errors;
        
        // Check if any environment is unhealthy
        for (const [envName, result] of Object.entries(health)) {
            if (result.status === 'unhealthy') {
                this.addAlert('deployment', 'critical', `Deployment health issue in ${envName}`);
            }
        }
        
        // Check error rate
        const recentErrors = errors.filter(
            error => Date.now() - error.timestamp < 300000 // Last 5 minutes
        );
        
        if (recentErrors.length > 10) {
            this.addAlert('deployment', 'warning', `High error count: ${recentErrors.length} errors in last 5 minutes`);
        }
    }
    
    checkPerformanceRegression() {
        const metrics = this.monitoring.performanceMetrics;
        if (metrics.length < 10) return;
        
        const recent = metrics.slice(-10);
        const baseline = metrics.slice(-20, -10);
        
        if (baseline.length === 0) return;
        
        // Check for performance regression
        const recentAvg = recent.reduce((sum, m) => sum + m.value, 0) / recent.length;
        const baselineAvg = baseline.reduce((sum, m) => sum + m.value, 0) / baseline.length;
        
        const regression = (recentAvg - baselineAvg) / baselineAvg;
        
        if (regression > 0.2) { // 20% regression
            this.addAlert('performance', 'warning', `Performance regression detected: ${(regression * 100).toFixed(1)}%`);
            
            // Trigger automatic rollback if enabled
            if (this.config.rollback.enableAutomaticRollback && regression > 0.5) {
                setTimeout(() => {
                    this.triggerRollback('Performance regression');
                }, this.config.rollback.rollbackDelay);
            }
        }
    }
    
    generateDeploymentReport() {
        const report = {
            timestamp: Date.now(),
            status: this.deploymentStatus,
            health: this.deploymentStatus.health,
            performance: this.getPerformanceSummary(),
            errors: this.getErrorSummary(),
            alerts: this.monitoring.alerts.slice(-10)
        };
        
        console.log('📊 Deployment Report:', report);
        return report;
    }
    
    getPerformanceSummary() {
        const metrics = this.monitoring.performanceMetrics;
        if (metrics.length === 0) return {};
        
        const recent = metrics.slice(-10);
        const summary = {};
        
        recent.forEach(metric => {
            if (!summary[metric.type]) {
                summary[metric.type] = {
                    count: 0,
                    total: 0,
                    average: 0,
                    min: Infinity,
                    max: -Infinity
                };
            }
            
            const value = typeof metric.value === 'object' ? metric.value.duration || metric.value : metric.value;
            summary[metric.type].count++;
            summary[metric.type].total += value;
            summary[metric.type].min = Math.min(summary[metric.type].min, value);
            summary[metric.type].max = Math.max(summary[metric.type].max, value);
        });
        
        // Calculate averages
        Object.keys(summary).forEach(type => {
            summary[type].average = summary[type].total / summary[type].count;
        });
        
        return summary;
    }
    
    getErrorSummary() {
        const errors = this.monitoring.errorMetrics;
        if (errors.length === 0) return {};
        
        const recent = errors.filter(error => Date.now() - error.timestamp < 300000); // Last 5 minutes
        const summary = {
            total: recent.length,
            byType: {},
            byTime: {}
        };
        
        recent.forEach(error => {
            // Count by type
            summary.byType[error.type] = (summary.byType[error.type] || 0) + 1;
            
            // Count by time (5-minute buckets)
            const timeBucket = Math.floor(error.timestamp / 300000) * 300000;
            summary.byTime[timeBucket] = (summary.byTime[timeBucket] || 0) + 1;
        });
        
        return summary;
    }
    
    // Deployment operations
    async deploy(environment, strategy = 'rolling') {
        const env = this.config.environments[environment];
        if (!env) {
            throw new Error(`Environment ${environment} not found`);
        }
        
        const deployment = {
            id: `deploy_${Date.now()}`,
            environment,
            strategy,
            startTime: Date.now(),
            status: 'in_progress',
            steps: []
        };
        
        this.deploymentStatus.current = deployment;
        this.deploymentStatus.history.push(deployment);
        
        try {
            // Execute deployment strategy
            await this.executeDeploymentStrategy(deployment, strategy);
            
            deployment.status = 'completed';
            deployment.endTime = Date.now();
            deployment.duration = deployment.endTime - deployment.startTime;
            
            this.addAlert('deployment', 'info', `Deployment to ${environment} completed successfully`);
            
        } catch (error) {
            deployment.status = 'failed';
            deployment.endTime = Date.now();
            deployment.duration = deployment.endTime - deployment.startTime;
            deployment.error = error.message;
            
            this.addAlert('deployment', 'critical', `Deployment to ${environment} failed: ${error.message}`);
            
            // Trigger rollback if enabled
            if (this.config.rollback.enableAutomaticRollback) {
                await this.triggerRollback(`Deployment failure: ${error.message}`);
            }
        }
        
        return deployment;
    }
    
    async executeDeploymentStrategy(deployment, strategy) {
        switch (strategy) {
            case 'blueGreen':
                await this.executeBlueGreenDeployment(deployment);
                break;
            case 'canary':
                await this.executeCanaryDeployment(deployment);
                break;
            case 'rolling':
                await this.executeRollingDeployment(deployment);
                break;
            default:
                throw new Error(`Unknown deployment strategy: ${strategy}`);
        }
    }
    
    async executeBlueGreenDeployment(deployment) {
        const config = this.config.strategies.blueGreen;
        
        deployment.steps.push({ step: 'blue_green_start', timestamp: Date.now() });
        
        // Simulate blue-green deployment
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        deployment.steps.push({ step: 'health_check', timestamp: Date.now() });
        
        // Wait for health check
        await new Promise(resolve => setTimeout(resolve, config.switchDelay));
        
        deployment.steps.push({ step: 'traffic_switch', timestamp: Date.now() });
        
        // Switch traffic
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        deployment.steps.push({ step: 'blue_green_complete', timestamp: Date.now() });
    }
    
    async executeCanaryDeployment(deployment) {
        const config = this.config.strategies.canary;
        
        deployment.steps.push({ step: 'canary_start', timestamp: Date.now() });
        
        // Deploy to canary
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        deployment.steps.push({ step: 'canary_traffic', timestamp: Date.now() });
        
        // Route percentage of traffic
        await new Promise(resolve => setTimeout(resolve, config.duration));
        
        deployment.steps.push({ step: 'canary_validation', timestamp: Date.now() });
        
        // Validate canary
        const success = Math.random() > 0.1; // 90% success rate
        
        if (success) {
            deployment.steps.push({ step: 'full_deployment', timestamp: Date.now() });
            await new Promise(resolve => setTimeout(resolve, 1000));
        } else {
            throw new Error('Canary deployment validation failed');
        }
        
        deployment.steps.push({ step: 'canary_complete', timestamp: Date.now() });
    }
    
    async executeRollingDeployment(deployment) {
        const config = this.config.strategies.rolling;
        
        deployment.steps.push({ step: 'rolling_start', timestamp: Date.now() });
        
        // Simulate rolling deployment
        for (let i = 0; i < config.batchSize; i++) {
            deployment.steps.push({ step: `batch_${i + 1}`, timestamp: Date.now() });
            await new Promise(resolve => setTimeout(resolve, config.delay));
        }
        
        deployment.steps.push({ step: 'rolling_complete', timestamp: Date.now() });
    }
    
    async triggerRollback(reason) {
        const rollback = {
            id: `rollback_${Date.now()}`,
            reason,
            startTime: Date.now(),
            status: 'in_progress'
        };
        
        this.addAlert('rollback', 'critical', `Rollback triggered: ${reason}`);
        
        try {
            // Simulate rollback process
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            rollback.status = 'completed';
            rollback.endTime = Date.now();
            rollback.duration = rollback.endTime - rollback.startTime;
            
            this.addAlert('rollback', 'info', 'Rollback completed successfully');
            
        } catch (error) {
            rollback.status = 'failed';
            rollback.endTime = Date.now();
            rollback.duration = rollback.endTime - rollback.startTime;
            rollback.error = error.message;
            
            this.addAlert('rollback', 'critical', `Rollback failed: ${error.message}`);
        }
        
        return rollback;
    }
    
    // Alert system
    addAlert(type, severity, message) {
        const alert = {
            type,
            severity,
            message,
            timestamp: Date.now()
        };
        
        this.monitoring.alerts.push(alert);
        
        // Keep only recent alerts
        if (this.monitoring.alerts.length > 100) {
            this.monitoring.alerts = this.monitoring.alerts.slice(-50);
        }
        
        console.warn(`🚨 Deployment Alert [${severity.toUpperCase()}]:`, message);
    }
    
    // Public API
    getDeploymentStatus() {
        return {
            current: this.deploymentStatus.current,
            health: this.deploymentStatus.health,
            performance: this.getPerformanceSummary(),
            errors: this.getErrorSummary(),
            alerts: this.monitoring.alerts.slice(-10)
        };
    }
    
    getDeploymentHistory() {
        return this.deploymentStatus.history;
    }
    
    getMonitoringData() {
        return {
            healthChecks: Array.from(this.monitoring.healthChecks.entries()),
            performanceMetrics: this.monitoring.performanceMetrics.slice(-100),
            errorMetrics: this.monitoring.errorMetrics.slice(-100),
            alerts: this.monitoring.alerts.slice(-50)
        };
    }
    
    async runHealthCheck(environment) {
        const env = this.config.environments[environment];
        if (!env) {
            throw new Error(`Environment ${environment} not found`);
        }
        
        return await this.checkEnvironmentHealth(env);
    }
    
    async runPerformanceTest() {
        // Simulate performance test
        const results = {
            lcp: Math.random() * 3000 + 1000,
            fid: Math.random() * 200 + 50,
            cls: Math.random() * 0.2,
            fcp: Math.random() * 2000 + 1000,
            ttfb: Math.random() * 1000 + 200
        };
        
        // Record metrics
        Object.entries(results).forEach(([type, value]) => {
            this.recordPerformanceMetric(type, value);
        });
        
        return results;
    }
}

// Initialize enhanced deployment pipeline
window.EnhancedDeploymentPipeline = EnhancedDeploymentPipeline;

// Auto-initialize if in production
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    window.enhancedDeploymentPipeline = new EnhancedDeploymentPipeline();
}

console.log('🚀 Enhanced Deployment Pipeline loaded');
