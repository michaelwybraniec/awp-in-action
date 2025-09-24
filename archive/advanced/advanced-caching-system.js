// Advanced Caching System
// Enhanced caching strategies with intelligent cache management, predictive caching, and adaptive policies

class AdvancedCachingSystem {
    constructor(config = {}) {
        this.config = {
            // Cache configuration
            enableIntelligentCaching: true,
            enablePredictiveCaching: true,
            enableAdaptivePolicies: true,
            enableCacheOptimization: true,
            enableCacheAnalytics: true,
            
            // Cache policies
            policies: {
                // Cache-first for static assets
                static: {
                    strategy: 'cache-first',
                    maxAge: 24 * 60 * 60 * 1000, // 24 hours
                    maxSize: 50 * 1024 * 1024, // 50MB
                    priority: 'high'
                },
                // Network-first for dynamic content
                dynamic: {
                    strategy: 'network-first',
                    maxAge: 5 * 60 * 1000, // 5 minutes
                    maxSize: 10 * 1024 * 1024, // 10MB
                    priority: 'medium'
                },
                // Stale-while-revalidate for API calls
                api: {
                    strategy: 'stale-while-revalidate',
                    maxAge: 2 * 60 * 1000, // 2 minutes
                    maxSize: 5 * 1024 * 1024, // 5MB
                    priority: 'high'
                },
                // Cache-only for critical resources
                critical: {
                    strategy: 'cache-only',
                    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
                    maxSize: 20 * 1024 * 1024, // 20MB
                    priority: 'critical'
                }
            },
            
            // Cache optimization
            optimization: {
                enableCompression: true,
                enableDeduplication: true,
                enablePrefetching: true,
                enableBackgroundSync: true,
                compressionThreshold: 1024, // 1KB
                prefetchThreshold: 0.8 // 80% confidence
            },
            
            // Analytics
            analytics: {
                enableMetrics: true,
                enablePredictions: true,
                enableOptimization: true,
                metricsInterval: 30000, // 30 seconds
                predictionInterval: 60000 // 1 minute
            },
            
            ...config
        };
        
        this.cache = new Map();
        this.cacheStats = {
            hits: 0,
            misses: 0,
            sets: 0,
            deletes: 0,
            size: 0,
            policies: {},
            performance: {
                averageResponseTime: 0,
                hitRate: 0,
                efficiency: 0
            }
        };
        
        this.predictions = {
            accessPatterns: new Map(),
            prefetchQueue: [],
            confidence: new Map()
        };
        
        this.analytics = {
            metrics: [],
            trends: [],
            optimizations: []
        };
        
        this.init();
    }
    
    init() {
        this.setupServiceWorker();
        this.setupCacheAnalytics();
        this.setupPredictiveCaching();
        this.setupCacheOptimization();
        
        console.log('🚀 Advanced Caching System initialized');
    }
    
    // Service Worker integration
    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.ready.then(registration => {
                this.serviceWorker = registration.active;
                this.setupCacheStrategies();
            });
        }
    }
    
    setupCacheStrategies() {
        // Define cache strategies for different resource types
        const strategies = {
            'cache-first': this.cacheFirstStrategy.bind(this),
            'network-first': this.networkFirstStrategy.bind(this),
            'stale-while-revalidate': this.staleWhileRevalidateStrategy.bind(this),
            'cache-only': this.cacheOnlyStrategy.bind(this)
        };
        
        this.strategies = strategies;
    }
    
    // Cache strategies implementation
    async cacheFirstStrategy(request, policy) {
        const cacheKey = this.generateCacheKey(request);
        const cached = await this.getFromCache(cacheKey);
        
        if (cached && !this.isExpired(cached, policy.maxAge)) {
            this.cacheStats.hits++;
            return cached.data;
        }
        
        this.cacheStats.misses++;
        const response = await this.fetchFromNetwork(request);
        await this.setCache(cacheKey, response, policy);
        return response;
    }
    
    async networkFirstStrategy(request, policy) {
        try {
            const response = await this.fetchFromNetwork(request);
            const cacheKey = this.generateCacheKey(request);
            await this.setCache(cacheKey, response, policy);
            this.cacheStats.hits++;
            return response;
        } catch (error) {
            const cacheKey = this.generateCacheKey(request);
            const cached = await this.getFromCache(cacheKey);
            
            if (cached) {
                this.cacheStats.hits++;
                return cached.data;
            }
            
            this.cacheStats.misses++;
            throw error;
        }
    }
    
    async staleWhileRevalidateStrategy(request, policy) {
        const cacheKey = this.generateCacheKey(request);
        const cached = await this.getFromCache(cacheKey);
        
        // Return cached data immediately if available
        if (cached) {
            this.cacheStats.hits++;
            
            // Revalidate in background if expired
            if (this.isExpired(cached, policy.maxAge)) {
                this.revalidateInBackground(request, cacheKey, policy);
            }
            
            return cached.data;
        }
        
        // Fetch from network if not cached
        this.cacheStats.misses++;
        const response = await this.fetchFromNetwork(request);
        await this.setCache(cacheKey, response, policy);
        return response;
    }
    
    async cacheOnlyStrategy(request, policy) {
        const cacheKey = this.generateCacheKey(request);
        const cached = await this.getFromCache(cacheKey);
        
        if (cached && !this.isExpired(cached, policy.maxAge)) {
            this.cacheStats.hits++;
            return cached.data;
        }
        
        this.cacheStats.misses++;
        throw new Error('Resource not available in cache');
    }
    
    // Cache operations
    async getFromCache(key) {
        const cached = this.cache.get(key);
        if (cached) {
            this.updateAccessStats(key);
            return cached;
        }
        return null;
    }
    
    async setCache(key, data, policy) {
        const cacheEntry = {
            data,
            timestamp: Date.now(),
            accessCount: 0,
            lastAccessed: Date.now(),
            size: this.calculateSize(data),
            policy: policy.name || 'default'
        };
        
        this.cache.set(key, cacheEntry);
        this.cacheStats.sets++;
        this.cacheStats.size += cacheEntry.size;
        
        // Check cache size limits
        await this.enforceCacheLimits(policy);
        
        // Update policy stats
        if (!this.cacheStats.policies[policy.name]) {
            this.cacheStats.policies[policy.name] = { hits: 0, misses: 0, size: 0 };
        }
        this.cacheStats.policies[policy.name].size += cacheEntry.size;
    }
    
    async deleteFromCache(key) {
        const cached = this.cache.get(key);
        if (cached) {
            this.cacheStats.size -= cached.size;
            this.cacheStats.deletes++;
            this.cache.delete(key);
        }
    }
    
    // Cache analytics
    setupCacheAnalytics() {
        if (!this.config.analytics.enableMetrics) return;
        
        setInterval(() => {
            this.collectCacheMetrics();
            this.analyzeCachePerformance();
            this.optimizeCache();
        }, this.config.analytics.metricsInterval);
    }
    
    collectCacheMetrics() {
        const metrics = {
            timestamp: Date.now(),
            stats: { ...this.cacheStats },
            cacheSize: this.cache.size,
            memoryUsage: this.estimateMemoryUsage(),
            hitRate: this.calculateHitRate(),
            efficiency: this.calculateEfficiency()
        };
        
        this.analytics.metrics.push(metrics);
        
        // Keep only recent metrics
        if (this.analytics.metrics.length > 1000) {
            this.analytics.metrics = this.analytics.metrics.slice(-500);
        }
    }
    
    analyzeCachePerformance() {
        const metrics = this.analytics.metrics;
        if (metrics.length < 10) return;
        
        const recent = metrics.slice(-10);
        const trends = {
            hitRate: this.calculateTrend(recent.map(m => m.hitRate)),
            efficiency: this.calculateTrend(recent.map(m => m.efficiency)),
            cacheSize: this.calculateTrend(recent.map(m => m.cacheSize))
        };
        
        this.analytics.trends.push({
            timestamp: Date.now(),
            trends
        });
        
        // Generate insights
        this.generateCacheInsights(trends);
    }
    
    generateCacheInsights(trends) {
        const insights = [];
        
        if (trends.hitRate < -0.05) {
            insights.push({
                type: 'performance',
                severity: 'warning',
                message: 'Cache hit rate is declining',
                recommendation: 'Consider adjusting cache policies or increasing cache size'
            });
        }
        
        if (trends.efficiency < -0.1) {
            insights.push({
                type: 'efficiency',
                severity: 'critical',
                message: 'Cache efficiency is decreasing',
                recommendation: 'Review cache eviction policies and optimize cache usage'
            });
        }
        
        if (trends.cacheSize > 0.2) {
            insights.push({
                type: 'size',
                severity: 'info',
                message: 'Cache size is growing rapidly',
                recommendation: 'Monitor memory usage and consider cache size limits'
            });
        }
        
        this.analytics.optimizations.push(...insights);
    }
    
    // Predictive caching
    setupPredictiveCaching() {
        if (!this.config.enablePredictiveCaching) return;
        
        setInterval(() => {
            this.analyzeAccessPatterns();
            this.generatePredictions();
            this.executePrefetching();
        }, this.config.analytics.predictionInterval);
    }
    
    analyzeAccessPatterns() {
        // Analyze access patterns to predict future requests
        const patterns = new Map();
        
        this.cache.forEach((entry, key) => {
            const pattern = {
                key,
                accessCount: entry.accessCount,
                lastAccessed: entry.lastAccessed,
                frequency: entry.accessCount / (Date.now() - entry.timestamp),
                recency: Date.now() - entry.lastAccessed
            };
            
            patterns.set(key, pattern);
        });
        
        this.predictions.accessPatterns = patterns;
    }
    
    generatePredictions() {
        const predictions = [];
        const patterns = this.predictions.accessPatterns;
        
        patterns.forEach((pattern, key) => {
            const confidence = this.calculatePredictionConfidence(pattern);
            
            if (confidence > this.config.optimization.prefetchThreshold) {
                predictions.push({
                    key,
                    confidence,
                    priority: this.calculatePriority(pattern),
                    estimatedAccess: this.estimateNextAccess(pattern)
                });
            }
        });
        
        // Sort by priority and confidence
        predictions.sort((a, b) => {
            const priorityScore = b.priority - a.priority;
            if (priorityScore !== 0) return priorityScore;
            return b.confidence - a.confidence;
        });
        
        this.predictions.prefetchQueue = predictions.slice(0, 10); // Top 10 predictions
    }
    
    calculatePredictionConfidence(pattern) {
        const frequency = pattern.frequency;
        const recency = pattern.recency;
        const accessCount = pattern.accessCount;
        
        // Higher confidence for frequently accessed, recent items
        const frequencyScore = Math.min(frequency * 1000, 1);
        const recencyScore = Math.max(0, 1 - (recency / (24 * 60 * 60 * 1000))); // 24 hours
        const accessScore = Math.min(accessCount / 10, 1);
        
        return (frequencyScore * 0.4 + recencyScore * 0.3 + accessScore * 0.3);
    }
    
    calculatePriority(pattern) {
        const frequency = pattern.frequency;
        const recency = pattern.recency;
        const accessCount = pattern.accessCount;
        
        // Higher priority for frequently accessed, recent items
        return (frequency * 1000 + (1 / (recency + 1)) * 100 + accessCount) / 3;
    }
    
    estimateNextAccess(pattern) {
        if (pattern.accessCount < 2) return null;
        
        const avgInterval = (Date.now() - pattern.timestamp) / pattern.accessCount;
        return Date.now() + avgInterval;
    }
    
    async executePrefetching() {
        if (!this.config.optimization.enablePrefetching) return;
        
        const queue = this.predictions.prefetchQueue;
        
        for (const prediction of queue) {
            try {
                await this.prefetchResource(prediction.key);
            } catch (error) {
                console.warn('Prefetch failed for:', prediction.key, error);
            }
        }
    }
    
    async prefetchResource(key) {
        // Implement prefetching logic based on resource type
        const resourceType = this.determineResourceType(key);
        const policy = this.getPolicyForResourceType(resourceType);
        
        if (policy && policy.strategy !== 'cache-only') {
            await this.cacheFirstStrategy(key, policy);
        }
    }
    
    // Cache optimization
    setupCacheOptimization() {
        if (!this.config.enableCacheOptimization) return;
        
        setInterval(() => {
            this.optimizeCache();
        }, 60000); // Every minute
    }
    
    async optimizeCache() {
        await this.enforceCacheLimits();
        await this.cleanupExpiredEntries();
        await this.optimizeCacheStructure();
    }
    
    async enforceCacheLimits(policy = null) {
        const policies = policy ? [policy] : Object.values(this.config.policies);
        
        for (const pol of policies) {
            const entries = Array.from(this.cache.entries())
                .filter(([key, entry]) => entry.policy === pol.name)
                .sort((a, b) => b[1].lastAccessed - a[1].lastAccessed);
            
            let totalSize = entries.reduce((sum, [key, entry]) => sum + entry.size, 0);
            
            // Remove oldest entries if size limit exceeded
            while (totalSize > pol.maxSize && entries.length > 0) {
                const [key, entry] = entries.pop();
                await this.deleteFromCache(key);
                totalSize -= entry.size;
            }
        }
    }
    
    async cleanupExpiredEntries() {
        const now = Date.now();
        const expiredKeys = [];
        
        this.cache.forEach((entry, key) => {
            const policy = this.config.policies[entry.policy];
            if (policy && this.isExpired(entry, policy.maxAge)) {
                expiredKeys.push(key);
            }
        });
        
        for (const key of expiredKeys) {
            await this.deleteFromCache(key);
        }
    }
    
    async optimizeCacheStructure() {
        // Implement cache structure optimization
        // This could include compression, deduplication, etc.
        
        if (this.config.optimization.enableCompression) {
            await this.compressCacheEntries();
        }
        
        if (this.config.optimization.enableDeduplication) {
            await this.deduplicateCacheEntries();
        }
    }
    
    async compressCacheEntries() {
        // Implement compression for large cache entries
        const largeEntries = Array.from(this.cache.entries())
            .filter(([key, entry]) => entry.size > this.config.optimization.compressionThreshold);
        
        for (const [key, entry] of largeEntries) {
            try {
                const compressed = await this.compressData(entry.data);
                if (compressed.length < entry.data.length) {
                    entry.data = compressed;
                    entry.compressed = true;
                    entry.size = compressed.length;
                }
            } catch (error) {
                console.warn('Compression failed for:', key, error);
            }
        }
    }
    
    async deduplicateCacheEntries() {
        // Implement deduplication for identical cache entries
        const entries = Array.from(this.cache.entries());
        const seen = new Map();
        
        for (const [key, entry] of entries) {
            const hash = await this.hashData(entry.data);
            
            if (seen.has(hash)) {
                // Duplicate found, remove the newer one
                await this.deleteFromCache(key);
            } else {
                seen.set(hash, key);
            }
        }
    }
    
    // Utility methods
    generateCacheKey(request) {
        if (typeof request === 'string') {
            return request;
        }
        
        if (request instanceof Request) {
            return request.url;
        }
        
        return JSON.stringify(request);
    }
    
    isExpired(entry, maxAge) {
        return Date.now() - entry.timestamp > maxAge;
    }
    
    calculateSize(data) {
        if (typeof data === 'string') {
            return new Blob([data]).size;
        }
        
        if (data instanceof Blob) {
            return data.size;
        }
        
        if (data instanceof ArrayBuffer) {
            return data.byteLength;
        }
        
        return JSON.stringify(data).length;
    }
    
    estimateMemoryUsage() {
        let totalSize = 0;
        this.cache.forEach(entry => {
            totalSize += entry.size;
        });
        return totalSize;
    }
    
    calculateHitRate() {
        const total = this.cacheStats.hits + this.cacheStats.misses;
        return total > 0 ? this.cacheStats.hits / total : 0;
    }
    
    calculateEfficiency() {
        const hitRate = this.calculateHitRate();
        const memoryUsage = this.estimateMemoryUsage();
        const maxMemory = 100 * 1024 * 1024; // 100MB
        
        const memoryEfficiency = Math.max(0, 1 - (memoryUsage / maxMemory));
        return (hitRate * 0.7 + memoryEfficiency * 0.3);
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
    
    updateAccessStats(key) {
        const entry = this.cache.get(key);
        if (entry) {
            entry.accessCount++;
            entry.lastAccessed = Date.now();
        }
    }
    
    determineResourceType(key) {
        if (key.includes('.js')) return 'script';
        if (key.includes('.css')) return 'stylesheet';
        if (key.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) return 'image';
        if (key.match(/\.(woff|woff2|ttf|otf)$/)) return 'font';
        if (key.includes('/api/')) return 'api';
        return 'other';
    }
    
    getPolicyForResourceType(type) {
        const typePolicies = {
            script: 'static',
            stylesheet: 'static',
            image: 'static',
            font: 'critical',
            api: 'api',
            other: 'dynamic'
        };
        
        const policyName = typePolicies[type] || 'dynamic';
        return this.config.policies[policyName];
    }
    
    async fetchFromNetwork(request) {
        const startTime = Date.now();
        
        try {
            const response = await fetch(request);
            const endTime = Date.now();
            
            this.cacheStats.performance.averageResponseTime = 
                (this.cacheStats.performance.averageResponseTime + (endTime - startTime)) / 2;
            
            return response;
        } catch (error) {
            throw error;
        }
    }
    
    async revalidateInBackground(request, cacheKey, policy) {
        try {
            const response = await this.fetchFromNetwork(request);
            await this.setCache(cacheKey, response, policy);
        } catch (error) {
            console.warn('Background revalidation failed:', error);
        }
    }
    
    async compressData(data) {
        // Simple compression implementation
        if (typeof data === 'string') {
            return data; // In a real implementation, you'd use compression
        }
        return data;
    }
    
    async hashData(data) {
        // Simple hash implementation
        if (typeof data === 'string') {
            let hash = 0;
            for (let i = 0; i < data.length; i++) {
                const char = data.charCodeAt(i);
                hash = ((hash << 5) - hash) + char;
                hash = hash & hash; // Convert to 32-bit integer
            }
            return hash.toString();
        }
        return JSON.stringify(data);
    }
    
    // Public API
    async get(key, policy = null) {
        const resourceType = this.determineResourceType(key);
        const pol = policy || this.getPolicyForResourceType(resourceType);
        
        if (!pol) {
            throw new Error('No policy found for resource type');
        }
        
        const strategy = this.strategies[pol.strategy];
        if (!strategy) {
            throw new Error(`Unknown strategy: ${pol.strategy}`);
        }
        
        return await strategy(key, pol);
    }
    
    async set(key, data, policy = null) {
        const resourceType = this.determineResourceType(key);
        const pol = policy || this.getPolicyForResourceType(resourceType);
        
        await this.setCache(key, data, pol);
    }
    
    async delete(key) {
        await this.deleteFromCache(key);
    }
    
    getStats() {
        return {
            ...this.cacheStats,
            hitRate: this.calculateHitRate(),
            efficiency: this.calculateEfficiency(),
            memoryUsage: this.estimateMemoryUsage(),
            cacheSize: this.cache.size
        };
    }
    
    getAnalytics() {
        return {
            metrics: this.analytics.metrics,
            trends: this.analytics.trends,
            optimizations: this.analytics.optimizations,
            predictions: this.predictions
        };
    }
    
    clear() {
        this.cache.clear();
        this.cacheStats = {
            hits: 0,
            misses: 0,
            sets: 0,
            deletes: 0,
            size: 0,
            policies: {},
            performance: {
                averageResponseTime: 0,
                hitRate: 0,
                efficiency: 0
            }
        };
    }
}

// Initialize advanced caching system
window.AdvancedCachingSystem = AdvancedCachingSystem;

// Auto-initialize if in production
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    window.advancedCachingSystem = new AdvancedCachingSystem();
}

console.log('🚀 Advanced Caching System loaded');
