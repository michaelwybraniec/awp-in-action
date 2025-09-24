// Optimization Effectiveness Validator
// Comprehensive validation of optimization effectiveness

class OptimizationValidator {
    constructor() {
        this.validationResults = {
            baseline: {},
            optimized: {},
            improvements: {},
            effectiveness: {},
            recommendations: []
        };
        
        this.isValidating = false;
        this.currentValidation = null;
        this.optimizationFeatures = [
            'codeSplitting',
            'lazyLoading',
            'cachingStrategy',
            'bundleOptimization',
            'resourceHints',
            'serviceWorker'
        ];
        
        this.init();
    }
    
    init() {
        this.createValidationInterface();
        this.setupValidationMetrics();
        console.log('Optimization Validator initialized');
    }
    
    // Create validation interface
    createValidationInterface() {
        const validationPanel = document.createElement('div');
        validationPanel.id = 'optimization-validator-panel';
        validationPanel.className = 'fixed bottom-4 left-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-50 max-w-sm';
        validationPanel.innerHTML = `
            <div class="mb-4">
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Optimization Validator</h3>
                <div class="flex items-center space-x-2 mb-3">
                    <input type="checkbox" id="validation-toggle" class="rounded">
                    <label for="validation-toggle" class="text-sm text-gray-700">Enable Validation</label>
                </div>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Validation Types:</label>
                <div class="space-y-2">
                    <label class="flex items-center">
                        <input type="checkbox" id="validate-baseline" class="rounded mr-2" checked>
                        <span class="text-sm">Baseline Performance</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="validate-optimized" class="rounded mr-2" checked>
                        <span class="text-sm">Optimized Performance</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="validate-comparison" class="rounded mr-2" checked>
                        <span class="text-sm">Before/After Comparison</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="validate-features" class="rounded mr-2" checked>
                        <span class="text-sm">Feature Effectiveness</span>
                    </label>
                </div>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Optimization Features:</label>
                <div class="space-y-1 max-h-24 overflow-y-auto">
                    ${this.optimizationFeatures.map(feature => `
                        <label class="flex items-center">
                            <input type="checkbox" id="validate-${feature}" class="rounded mr-2" checked>
                            <span class="text-sm">${this.formatFeatureName(feature)}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
            
            <div class="mb-4">
                <button id="start-validation" class="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded text-sm font-medium">
                    Start Validation
                </button>
                <button id="stop-validation" class="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded text-sm font-medium mt-2" disabled>
                    Stop Validation
                </button>
            </div>
            
            <div class="border-t pt-3">
                <h4 class="text-sm font-semibold text-gray-800 mb-2">Validation Progress:</h4>
                <div class="text-xs space-y-1">
                    <div class="flex justify-between">
                        <span>Current Test:</span>
                        <span id="current-validation">--</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Progress:</span>
                        <span id="validation-progress">0/0</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Status:</span>
                        <span id="validation-status">Ready</span>
                    </div>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div id="validation-progress-bar" class="bg-purple-600 h-2 rounded-full transition-all duration-300" style="width: 0%"></div>
                </div>
            </div>
            
            <div class="mt-3">
                <button id="export-validation" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded text-xs">
                    Export Results
                </button>
            </div>
        `;
        
        document.body.appendChild(validationPanel);
        this.setupValidationEvents();
    }
    
    // Setup validation event handlers
    setupValidationEvents() {
        const toggle = document.getElementById('validation-toggle');
        const startBtn = document.getElementById('start-validation');
        const stopBtn = document.getElementById('stop-validation');
        const exportBtn = document.getElementById('export-validation');
        
        toggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                this.enableValidation();
            } else {
                this.disableValidation();
            }
        });
        
        startBtn.addEventListener('click', () => {
            this.startValidation();
        });
        
        stopBtn.addEventListener('click', () => {
            this.stopValidation();
        });
        
        exportBtn.addEventListener('click', () => {
            this.exportResults();
        });
    }
    
    // Setup validation metrics
    setupValidationMetrics() {
        this.validationMetrics = {
            performance: [
                'loadTime',
                'resourceCount',
                'totalSize',
                'cacheHitRate',
                'errorRate',
                'lcp',
                'fid',
                'cls',
                'fcp',
                'ttfb'
            ],
            optimization: [
                'codeSplittingEnabled',
                'lazyLoadingEnabled',
                'cachingEnabled',
                'bundleOptimizationEnabled',
                'resourceHintsEnabled',
                'serviceWorkerEnabled'
            ],
            userExperience: [
                'interactionTime',
                'scrollPerformance',
                'animationFrameRate',
                'memoryUsage'
            ]
        };
    }
    
    // Format feature name
    formatFeatureName(feature) {
        return feature.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
    }
    
    // Enable validation
    enableValidation() {
        console.log('Optimization validation enabled');
    }
    
    // Disable validation
    disableValidation() {
        if (this.isValidating) {
            this.stopValidation();
        }
        console.log('Optimization validation disabled');
    }
    
    // Start validation
    async startValidation() {
        if (this.isValidating) return;
        
        this.isValidating = true;
        this.validationResults = {
            baseline: {},
            optimized: {},
            improvements: {},
            effectiveness: {},
            recommendations: []
        };
        
        // Get selected validation types
        const selectedTypes = this.getSelectedValidationTypes();
        const selectedFeatures = this.getSelectedFeatures();
        
        // Build validation queue
        this.validationQueue = [];
        for (const type of selectedTypes) {
            for (const feature of selectedFeatures) {
                this.validationQueue.push({
                    type: type,
                    feature: feature,
                    status: 'pending'
                });
            }
        }
        
        this.updateValidationUI(true);
        
        // Run validations
        for (let i = 0; i < this.validationQueue.length; i++) {
            if (!this.isValidating) break;
            
            const validation = this.validationQueue[i];
            this.currentValidation = validation;
            this.updateValidationProgress(i + 1, this.validationQueue.length, validation);
            
            try {
                await this.runValidation(validation);
                validation.status = 'completed';
            } catch (error) {
                validation.status = 'failed';
                validation.error = error.message;
                console.error(`Validation failed: ${validation.type} - ${validation.feature}`, error);
            }
        }
        
        this.calculateEffectiveness();
        this.generateRecommendations();
        this.updateValidationUI(false);
        this.isValidating = false;
        
        console.log('Optimization validation completed', this.validationResults);
    }
    
    // Stop validation
    stopValidation() {
        this.isValidating = false;
        this.currentValidation = null;
        this.updateValidationUI(false);
        console.log('Optimization validation stopped');
    }
    
    // Get selected validation types
    getSelectedValidationTypes() {
        const types = [];
        const typeMap = {
            'validate-baseline': 'baseline',
            'validate-optimized': 'optimized',
            'validate-comparison': 'comparison',
            'validate-features': 'features'
        };
        
        for (const [checkboxId, type] of Object.entries(typeMap)) {
            const checkbox = document.getElementById(checkboxId);
            if (checkbox && checkbox.checked) {
                types.push(type);
            }
        }
        return types;
    }
    
    // Get selected features
    getSelectedFeatures() {
        const features = [];
        for (const feature of this.optimizationFeatures) {
            const checkbox = document.getElementById(`validate-${feature}`);
            if (checkbox && checkbox.checked) {
                features.push(feature);
            }
        }
        return features;
    }
    
    // Run individual validation
    async runValidation(validation) {
        const { type, feature } = validation;
        
        switch (type) {
            case 'baseline':
                await this.validateBaseline(feature);
                break;
            case 'optimized':
                await this.validateOptimized(feature);
                break;
            case 'comparison':
                await this.validateComparison(feature);
                break;
            case 'features':
                await this.validateFeatureEffectiveness(feature);
                break;
        }
        
        // Wait for stabilization
        await this.waitForStabilization();
    }
    
    // Validate baseline performance
    async validateBaseline(feature) {
        // Disable optimizations
        await this.disableOptimizations();
        
        // Measure baseline performance
        const metrics = await this.measurePerformance();
        this.validationResults.baseline[feature] = metrics;
    }
    
    // Validate optimized performance
    async validateOptimized(feature) {
        // Enable optimizations
        await this.enableOptimizations();
        
        // Measure optimized performance
        const metrics = await this.measurePerformance();
        this.validationResults.optimized[feature] = metrics;
    }
    
    // Validate comparison
    async validateComparison(feature) {
        const baseline = this.validationResults.baseline[feature];
        const optimized = this.validationResults.optimized[feature];
        
        if (baseline && optimized) {
            const improvements = this.calculateImprovements(baseline, optimized);
            this.validationResults.improvements[feature] = improvements;
        }
    }
    
    // Validate feature effectiveness
    async validateFeatureEffectiveness(feature) {
        const effectiveness = await this.measureFeatureEffectiveness(feature);
        this.validationResults.effectiveness[feature] = effectiveness;
    }
    
    // Disable optimizations
    async disableOptimizations() {
        // Disable code splitting
        if (window.Alpine && window.Alpine.store) {
            const app = window.Alpine.store('app');
            if (app) {
                app.coreFeaturesEnabled = false;
                app.enhancedFeaturesEnabled = false;
            }
        }
        
        // Disable lazy loading
        const lazyElements = document.querySelectorAll('[data-lazy]');
        lazyElements.forEach(element => {
            element.style.opacity = '1';
            element.classList.remove('animate-loaded');
        });
        
        // Disable service worker
        if (navigator.serviceWorker) {
            const registrations = await navigator.serviceWorker.getRegistrations();
            for (const registration of registrations) {
                await registration.unregister();
            }
        }
        
        // Remove resource hints
        document.querySelectorAll('link[rel="preload"], link[rel="prefetch"]').forEach(link => {
            link.remove();
        });
        
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    // Enable optimizations
    async enableOptimizations() {
        // Enable code splitting
        if (window.Alpine && window.Alpine.store) {
            const app = window.Alpine.store('app');
            if (app) {
                app.coreFeaturesEnabled = true;
                app.enhancedFeaturesEnabled = true;
            }
        }
        
        // Enable lazy loading
        if (window.Alpine && window.Alpine.store) {
            const app = window.Alpine.store('app');
            if (app && app.initLazyLoading) {
                app.initLazyLoading();
            }
        }
        
        // Enable service worker
        if (window.Alpine && window.Alpine.store) {
            const app = window.Alpine.store('app');
            if (app && app.initServiceWorker) {
                app.initServiceWorker();
            }
        }
        
        // Enable resource hints
        if (window.Alpine && window.Alpine.store) {
            const app = window.Alpine.store('app');
            if (app && app.initResourceHints) {
                app.initResourceHints();
            }
        }
        
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    // Measure performance
    async measurePerformance() {
        const metrics = {};
        
        // Performance metrics
        if (window.performanceMonitor) {
            const perfMetrics = window.performanceMonitor.getMetrics();
            metrics.loadTime = perfMetrics.resourceMetrics.loadTime;
            metrics.resourceCount = perfMetrics.resourceMetrics.totalResources;
            metrics.totalSize = perfMetrics.resourceMetrics.totalSize;
            metrics.cacheHitRate = perfMetrics.resourceMetrics.cacheHitRate;
            metrics.errorRate = perfMetrics.resourceMetrics.errorRate;
            metrics.lcp = perfMetrics.coreWebVitals.lcp;
            metrics.fid = perfMetrics.coreWebVitals.fid;
            metrics.cls = perfMetrics.coreWebVitals.cls;
            metrics.fcp = perfMetrics.coreWebVitals.fcp;
            metrics.ttfb = perfMetrics.coreWebVitals.ttfb;
        }
        
        // User experience metrics
        if (window.performanceMonitor) {
            const perfMetrics = window.performanceMonitor.getMetrics();
            metrics.interactionTime = perfMetrics.userExperience.interactionTime;
            metrics.scrollPerformance = perfMetrics.userExperience.scrollPerformance;
            metrics.animationFrameRate = perfMetrics.userExperience.animationFrameRate;
            metrics.memoryUsage = perfMetrics.userExperience.memoryUsage;
        }
        
        return metrics;
    }
    
    // Calculate improvements
    calculateImprovements(baseline, optimized) {
        const improvements = {};
        
        for (const [metric, baselineValue] of Object.entries(baseline)) {
            const optimizedValue = optimized[metric];
            if (baselineValue !== null && optimizedValue !== null) {
                const improvement = this.calculateImprovementPercentage(baselineValue, optimizedValue, metric);
                improvements[metric] = {
                    baseline: baselineValue,
                    optimized: optimizedValue,
                    improvement: improvement,
                    improvementPercentage: this.calculatePercentage(baselineValue, optimizedValue, metric)
                };
            }
        }
        
        return improvements;
    }
    
    // Calculate improvement percentage
    calculateImprovementPercentage(baseline, optimized, metric) {
        // For metrics where lower is better (loadTime, errorRate, etc.)
        const lowerIsBetter = ['loadTime', 'errorRate', 'lcp', 'fid', 'cls', 'fcp', 'ttfb', 'interactionTime', 'scrollPerformance', 'memoryUsage'];
        
        if (lowerIsBetter.includes(metric)) {
            return baseline - optimized;
        } else {
            // For metrics where higher is better (cacheHitRate, animationFrameRate, etc.)
            return optimized - baseline;
        }
    }
    
    // Calculate percentage
    calculatePercentage(baseline, optimized, metric) {
        if (baseline === 0) return 0;
        
        const lowerIsBetter = ['loadTime', 'errorRate', 'lcp', 'fid', 'cls', 'fcp', 'ttfb', 'interactionTime', 'scrollPerformance', 'memoryUsage'];
        
        if (lowerIsBetter.includes(metric)) {
            return ((baseline - optimized) / baseline) * 100;
        } else {
            return ((optimized - baseline) / baseline) * 100;
        }
    }
    
    // Measure feature effectiveness
    async measureFeatureEffectiveness(feature) {
        const effectiveness = {
            enabled: false,
            impact: 0,
            efficiency: 0,
            userExperience: 0
        };
        
        switch (feature) {
            case 'codeSplitting':
                effectiveness.enabled = this.isCodeSplittingEnabled();
                effectiveness.impact = this.measureCodeSplittingImpact();
                break;
            case 'lazyLoading':
                effectiveness.enabled = this.isLazyLoadingEnabled();
                effectiveness.impact = this.measureLazyLoadingImpact();
                break;
            case 'cachingStrategy':
                effectiveness.enabled = this.isCachingEnabled();
                effectiveness.impact = this.measureCachingImpact();
                break;
            case 'bundleOptimization':
                effectiveness.enabled = this.isBundleOptimizationEnabled();
                effectiveness.impact = this.measureBundleOptimizationImpact();
                break;
            case 'resourceHints':
                effectiveness.enabled = this.isResourceHintsEnabled();
                effectiveness.impact = this.measureResourceHintsImpact();
                break;
            case 'serviceWorker':
                effectiveness.enabled = this.isServiceWorkerEnabled();
                effectiveness.impact = this.measureServiceWorkerImpact();
                break;
        }
        
        return effectiveness;
    }
    
    // Feature detection methods
    isCodeSplittingEnabled() {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        return app && (app.coreFeaturesEnabled || app.enhancedFeaturesEnabled);
    }
    
    isLazyLoadingEnabled() {
        const lazyElements = document.querySelectorAll('[data-lazy]');
        return lazyElements.length > 0;
    }
    
    isCachingEnabled() {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        return app && app.currentCacheStrategy;
    }
    
    isBundleOptimizationEnabled() {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        return app && app.currentBundleConfig;
    }
    
    isResourceHintsEnabled() {
        const preloadLinks = document.querySelectorAll('link[rel="preload"]');
        const prefetchLinks = document.querySelectorAll('link[rel="prefetch"]');
        return preloadLinks.length > 0 || prefetchLinks.length > 0;
    }
    
    isServiceWorkerEnabled() {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        return app && app.serviceWorker && app.serviceWorker.registered;
    }
    
    // Impact measurement methods
    measureCodeSplittingImpact() {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app && app.loadedModules) {
            const loadedCount = Object.values(app.loadedModules).filter(Boolean).length;
            return loadedCount / 3; // 3 total modules
        }
        return 0;
    }
    
    measureLazyLoadingImpact() {
        const lazyElements = document.querySelectorAll('[data-lazy]');
        const totalElements = document.querySelectorAll('[class*="component"], [class*="card"]');
        return totalElements.length > 0 ? lazyElements.length / totalElements.length : 0;
    }
    
    measureCachingImpact() {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app && app.getCurrentCacheSize) {
            const cacheSize = app.getCurrentCacheSize();
            return Math.min(cacheSize / (1024 * 1024), 1); // Normalize to 0-1
        }
        return 0;
    }
    
    measureBundleOptimizationImpact() {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app && app.bundleSize) {
            const maxSize = 200 * 1024; // 200KB
            return Math.max(0, 1 - (app.bundleSize / maxSize));
        }
        return 0;
    }
    
    measureResourceHintsImpact() {
        const preloadLinks = document.querySelectorAll('link[rel="preload"]');
        const prefetchLinks = document.querySelectorAll('link[rel="prefetch"]');
        return Math.min((preloadLinks.length + prefetchLinks.length) / 10, 1);
    }
    
    measureServiceWorkerImpact() {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app && app.serviceWorker) {
            return app.serviceWorker.registered ? 1 : 0;
        }
        return 0;
    }
    
    // Calculate overall effectiveness
    calculateEffectiveness() {
        const effectiveness = {};
        
        for (const [feature, improvements] of Object.entries(this.validationResults.improvements)) {
            let totalImprovement = 0;
            let metricCount = 0;
            
            for (const [metric, data] of Object.entries(improvements)) {
                if (data.improvementPercentage !== undefined) {
                    totalImprovement += Math.abs(data.improvementPercentage);
                    metricCount++;
                }
            }
            
            effectiveness[feature] = {
                averageImprovement: metricCount > 0 ? totalImprovement / metricCount : 0,
                totalMetrics: metricCount,
                effectiveness: this.calculateEffectivenessScore(improvements)
            };
        }
        
        this.validationResults.effectiveness = effectiveness;
    }
    
    // Calculate effectiveness score
    calculateEffectivenessScore(improvements) {
        let score = 0;
        let weight = 0;
        
        const weights = {
            loadTime: 0.3,
            lcp: 0.2,
            fid: 0.15,
            cls: 0.15,
            cacheHitRate: 0.1,
            errorRate: 0.1
        };
        
        for (const [metric, data] of Object.entries(improvements)) {
            if (weights[metric] && data.improvementPercentage !== undefined) {
                score += Math.abs(data.improvementPercentage) * weights[metric];
                weight += weights[metric];
            }
        }
        
        return weight > 0 ? score / weight : 0;
    }
    
    // Generate recommendations
    generateRecommendations() {
        this.validationResults.recommendations = [];
        
        for (const [feature, effectiveness] of Object.entries(this.validationResults.effectiveness)) {
            if (effectiveness.effectiveness < 10) {
                this.validationResults.recommendations.push({
                    feature: feature,
                    issue: 'Low effectiveness',
                    recommendation: `Consider improving ${feature} implementation for better performance gains`
                });
            }
            
            if (effectiveness.averageImprovement < 5) {
                this.validationResults.recommendations.push({
                    feature: feature,
                    issue: 'Minimal improvement',
                    recommendation: `Review ${feature} configuration for better optimization`
                });
            }
        }
    }
    
    // Wait for stabilization
    async waitForStabilization() {
        await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    // Update validation UI
    updateValidationUI(isValidating) {
        document.getElementById('start-validation').disabled = isValidating;
        document.getElementById('stop-validation').disabled = !isValidating;
        
        if (isValidating) {
            document.getElementById('optimization-validator-panel').classList.add('ring-2', 'ring-purple-500');
        } else {
            document.getElementById('optimization-validator-panel').classList.remove('ring-2', 'ring-purple-500');
        }
    }
    
    // Update validation progress
    updateValidationProgress(current, total, validation) {
        document.getElementById('current-validation').textContent = `${validation.type} - ${validation.feature}`;
        document.getElementById('validation-progress').textContent = `${current}/${total}`;
        document.getElementById('validation-status').textContent = 'Running';
        
        const progress = (current / total) * 100;
        document.getElementById('validation-progress-bar').style.width = `${progress}%`;
    }
    
    // Export results
    exportResults() {
        const exportData = {
            timestamp: new Date().toISOString(),
            validationResults: this.validationResults,
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `optimization-validation-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        console.log('Optimization validation results exported:', exportData);
    }
    
    // Get validation results
    getValidationResults() {
        return this.validationResults;
    }
}

// Initialize optimization validator when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.optimizationValidator = new OptimizationValidator();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = OptimizationValidator;
}
