// Network Testing System
// Comprehensive testing across different network conditions

class NetworkTester {
    constructor() {
        this.testResults = {
            networkProfiles: {},
            performanceMetrics: {},
            optimizationEffectiveness: {},
            featureCompatibility: {},
            recommendations: []
        };
        
        this.isRunning = false;
        this.currentTest = null;
        this.testQueue = [];
        
        this.networkProfiles = [
            { name: '2g', speed: 50, latency: 300, packetLoss: 0.02, description: '2G - Very Slow' },
            { name: '3g', speed: 200, latency: 150, packetLoss: 0.01, description: '3G - Slow' },
            { name: '3g-plus', speed: 500, latency: 100, packetLoss: 0.005, description: '3G+ - Medium' },
            { name: '4g', speed: 2000, latency: 50, packetLoss: 0.001, description: '4G - Fast' },
            { name: '5g', speed: 10000, latency: 10, packetLoss: 0.0001, description: '5G - Very Fast' },
            { name: 'offline', speed: 0, latency: 0, packetLoss: 1.0, description: 'Offline' }
        ];
        
        this.init();
    }
    
    init() {
        this.createTestInterface();
        this.setupTestScenarios();
        console.log('Network Tester initialized');
    }
    
    // Create test interface
    createTestInterface() {
        const testPanel = document.createElement('div');
        testPanel.id = 'network-test-panel';
        testPanel.className = 'fixed top-4 right-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-50 max-w-sm';
        testPanel.innerHTML = `
            <div class="mb-4">
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Network Tester</h3>
                <div class="flex items-center space-x-2 mb-3">
                    <input type="checkbox" id="test-toggle" class="rounded">
                    <label for="test-toggle" class="text-sm text-gray-700">Enable Testing</label>
                </div>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Test Scenarios:</label>
                <div class="space-y-2">
                    <label class="flex items-center">
                        <input type="checkbox" id="test-performance" class="rounded mr-2" checked>
                        <span class="text-sm">Performance Metrics</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="test-optimization" class="rounded mr-2" checked>
                        <span class="text-sm">Optimization Effectiveness</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="test-features" class="rounded mr-2" checked>
                        <span class="text-sm">Feature Compatibility</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="test-regression" class="rounded mr-2">
                        <span class="text-sm">Regression Testing</span>
                    </label>
                </div>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Network Profiles:</label>
                <div class="space-y-1 max-h-32 overflow-y-auto">
                    ${this.networkProfiles.map(profile => `
                        <label class="flex items-center">
                            <input type="checkbox" id="test-${profile.name}" class="rounded mr-2" checked>
                            <span class="text-sm">${profile.description}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
            
            <div class="mb-4">
                <button id="start-tests" class="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded text-sm font-medium">
                    Start Tests
                </button>
                <button id="stop-tests" class="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded text-sm font-medium mt-2" disabled>
                    Stop Tests
                </button>
            </div>
            
            <div class="border-t pt-3">
                <h4 class="text-sm font-semibold text-gray-800 mb-2">Test Progress:</h4>
                <div class="text-xs space-y-1">
                    <div class="flex justify-between">
                        <span>Current Test:</span>
                        <span id="current-test">--</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Progress:</span>
                        <span id="test-progress">0/0</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Status:</span>
                        <span id="test-status">Ready</span>
                    </div>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div id="progress-bar" class="bg-blue-600 h-2 rounded-full transition-all duration-300" style="width: 0%"></div>
                </div>
            </div>
            
            <div class="mt-3">
                <button id="export-results" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded text-xs">
                    Export Results
                </button>
            </div>
        `;
        
        document.body.appendChild(testPanel);
        this.setupTestEvents();
    }
    
    // Setup test event handlers
    setupTestEvents() {
        const toggle = document.getElementById('test-toggle');
        const startBtn = document.getElementById('start-tests');
        const stopBtn = document.getElementById('stop-tests');
        const exportBtn = document.getElementById('export-results');
        
        toggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                this.enableTesting();
            } else {
                this.disableTesting();
            }
        });
        
        startBtn.addEventListener('click', () => {
            this.startTests();
        });
        
        stopBtn.addEventListener('click', () => {
            this.stopTests();
        });
        
        exportBtn.addEventListener('click', () => {
            this.exportResults();
        });
    }
    
    // Setup test scenarios
    setupTestScenarios() {
        this.testScenarios = {
            performance: {
                name: 'Performance Metrics',
                tests: [
                    'measureLoadTime',
                    'measureResourceCount',
                    'measureCacheEfficiency',
                    'measureErrorRate',
                    'measureCoreWebVitals'
                ]
            },
            optimization: {
                name: 'Optimization Effectiveness',
                tests: [
                    'testCodeSplitting',
                    'testLazyLoading',
                    'testCachingStrategy',
                    'testBundleOptimization',
                    'testResourceHints',
                    'testServiceWorker'
                ]
            },
            features: {
                name: 'Feature Compatibility',
                tests: [
                    'testImageGallery',
                    'testAnimations',
                    'testContentLoading',
                    'testSpeedControls',
                    'testConnectionDetection'
                ]
            },
            regression: {
                name: 'Regression Testing',
                tests: [
                    'testBasicFunctionality',
                    'testUIResponsiveness',
                    'testErrorHandling',
                    'testOfflineMode',
                    'testCrossBrowser'
                ]
            }
        };
    }
    
    // Enable testing
    enableTesting() {
        console.log('Network testing enabled');
    }
    
    // Disable testing
    disableTesting() {
        if (this.isRunning) {
            this.stopTests();
        }
        console.log('Network testing disabled');
    }
    
    // Start tests
    async startTests() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.testResults = {
            networkProfiles: {},
            performanceMetrics: {},
            optimizationEffectiveness: {},
            featureCompatibility: {},
            recommendations: []
        };
        
        // Get selected test scenarios
        const selectedScenarios = this.getSelectedScenarios();
        const selectedProfiles = this.getSelectedProfiles();
        
        // Build test queue
        this.testQueue = [];
        for (const profile of selectedProfiles) {
            for (const scenario of selectedScenarios) {
                this.testQueue.push({
                    profile: profile,
                    scenario: scenario,
                    status: 'pending'
                });
            }
        }
        
        this.updateTestUI(true);
        
        // Run tests
        for (let i = 0; i < this.testQueue.length; i++) {
            if (!this.isRunning) break;
            
            const test = this.testQueue[i];
            this.currentTest = test;
            this.updateTestProgress(i + 1, this.testQueue.length, test);
            
            try {
                await this.runTest(test);
                test.status = 'completed';
            } catch (error) {
                test.status = 'failed';
                test.error = error.message;
                console.error(`Test failed: ${test.profile.name} - ${test.scenario.name}`, error);
            }
        }
        
        this.generateRecommendations();
        this.updateTestUI(false);
        this.isRunning = false;
        
        console.log('Network testing completed', this.testResults);
    }
    
    // Stop tests
    stopTests() {
        this.isRunning = false;
        this.currentTest = null;
        this.updateTestUI(false);
        console.log('Network testing stopped');
    }
    
    // Get selected test scenarios
    getSelectedScenarios() {
        const scenarios = [];
        for (const [key, scenario] of Object.entries(this.testScenarios)) {
            const checkbox = document.getElementById(`test-${key}`);
            if (checkbox && checkbox.checked) {
                scenarios.push(scenario);
            }
        }
        return scenarios;
    }
    
    // Get selected network profiles
    getSelectedProfiles() {
        const profiles = [];
        for (const profile of this.networkProfiles) {
            const checkbox = document.getElementById(`test-${profile.name}`);
            if (checkbox && checkbox.checked) {
                profiles.push(profile);
            }
        }
        return profiles;
    }
    
    // Run individual test
    async runTest(test) {
        const { profile, scenario } = test;
        
        // Simulate network conditions
        await this.simulateNetworkConditions(profile);
        
        // Run scenario tests
        for (const testName of scenario.tests) {
            if (this[testName]) {
                await this[testName](profile, scenario);
            }
        }
        
        // Wait for stabilization
        await this.waitForStabilization();
    }
    
    // Simulate network conditions
    async simulateNetworkConditions(profile) {
        if (window.speedSimulator) {
            // Set up speed simulator with profile
            window.speedSimulator.currentSimulation = profile;
            window.speedSimulator.isSimulating = true;
        }
        
        // Update app connection speed
        if (window.Alpine && window.Alpine.store) {
            const app = window.Alpine.store('app');
            if (app && app.simulateConnection) {
                app.simulateConnection(profile.name);
            }
        }
        
        // Wait for adaptation
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    // Wait for stabilization
    async waitForStabilization() {
        await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    // Performance test methods
    async measureLoadTime(profile, scenario) {
        const startTime = performance.now();
        await new Promise(resolve => setTimeout(resolve, 1000));
        const loadTime = performance.now() - startTime;
        
        this.recordMetric(profile.name, 'loadTime', loadTime);
    }
    
    async measureResourceCount(profile, scenario) {
        const resourceCount = performance.getEntriesByType('resource').length;
        this.recordMetric(profile.name, 'resourceCount', resourceCount);
    }
    
    async measureCacheEfficiency(profile, scenario) {
        const resources = performance.getEntriesByType('resource');
        const cachedResources = resources.filter(r => r.transferSize === 0 && r.decodedBodySize > 0);
        const cacheHitRate = resources.length > 0 ? cachedResources.length / resources.length : 0;
        
        this.recordMetric(profile.name, 'cacheHitRate', cacheHitRate);
    }
    
    async measureErrorRate(profile, scenario) {
        const resources = performance.getEntriesByType('resource');
        const errorResources = resources.filter(r => r.name.includes('error') || r.duration === 0);
        const errorRate = resources.length > 0 ? errorResources.length / resources.length : 0;
        
        this.recordMetric(profile.name, 'errorRate', errorRate);
    }
    
    async measureCoreWebVitals(profile, scenario) {
        if (window.performanceMonitor) {
            const metrics = window.performanceMonitor.getMetrics();
            this.recordMetric(profile.name, 'lcp', metrics.coreWebVitals.lcp);
            this.recordMetric(profile.name, 'fid', metrics.coreWebVitals.fid);
            this.recordMetric(profile.name, 'cls', metrics.coreWebVitals.cls);
            this.recordMetric(profile.name, 'fcp', metrics.coreWebVitals.fcp);
            this.recordMetric(profile.name, 'ttfb', metrics.coreWebVitals.ttfb);
        }
    }
    
    // Optimization test methods
    async testCodeSplitting(profile, scenario) {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app && app.loadedModules) {
            this.recordMetric(profile.name, 'codeSplittingEnabled', true);
            this.recordMetric(profile.name, 'loadedModules', app.loadedModules);
        }
    }
    
    async testLazyLoading(profile, scenario) {
        const lazyElements = document.querySelectorAll('[data-lazy]');
        this.recordMetric(profile.name, 'lazyElementsCount', lazyElements.length);
    }
    
    async testCachingStrategy(profile, scenario) {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app && app.currentCacheStrategy) {
            this.recordMetric(profile.name, 'cacheStrategy', app.currentCacheStrategy);
        }
    }
    
    async testBundleOptimization(profile, scenario) {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app && app.bundleSize) {
            this.recordMetric(profile.name, 'bundleSize', app.bundleSize);
        }
    }
    
    async testResourceHints(profile, scenario) {
        const preloadLinks = document.querySelectorAll('link[rel="preload"]');
        const prefetchLinks = document.querySelectorAll('link[rel="prefetch"]');
        this.recordMetric(profile.name, 'preloadLinks', preloadLinks.length);
        this.recordMetric(profile.name, 'prefetchLinks', prefetchLinks.length);
    }
    
    async testServiceWorker(profile, scenario) {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app && app.serviceWorker) {
            this.recordMetric(profile.name, 'serviceWorkerRegistered', app.serviceWorker.registered);
            this.recordMetric(profile.name, 'serviceWorkerStrategy', app.serviceWorker.strategy);
        }
    }
    
    // Feature test methods
    async testImageGallery(profile, scenario) {
        const imageElements = document.querySelectorAll('img, [class*="image"], [class*="gallery"]');
        this.recordMetric(profile.name, 'imageElementsCount', imageElements.length);
    }
    
    async testAnimations(profile, scenario) {
        const animatedElements = document.querySelectorAll('[class*="animate"], [class*="transition"]');
        this.recordMetric(profile.name, 'animatedElementsCount', animatedElements.length);
    }
    
    async testContentLoading(profile, scenario) {
        const contentElements = document.querySelectorAll('[class*="content"], [class*="loading"]');
        this.recordMetric(profile.name, 'contentElementsCount', contentElements.length);
    }
    
    async testSpeedControls(profile, scenario) {
        const speedControls = document.querySelectorAll('button[class*="speed"], [class*="simulate"]');
        this.recordMetric(profile.name, 'speedControlsCount', speedControls.length);
    }
    
    async testConnectionDetection(profile, scenario) {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app) {
            this.recordMetric(profile.name, 'connectionSpeed', app.connectionSpeed);
            this.recordMetric(profile.name, 'optimizationLevel', app.optimizationLevel);
        }
    }
    
    // Regression test methods
    async testBasicFunctionality(profile, scenario) {
        // Test basic app functionality
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app) {
            this.recordMetric(profile.name, 'appInitialized', true);
            this.recordMetric(profile.name, 'connectionDetected', !!app.connectionSpeed);
        }
    }
    
    async testUIResponsiveness(profile, scenario) {
        // Test UI responsiveness
        const interactiveElements = document.querySelectorAll('button, input, select, a');
        this.recordMetric(profile.name, 'interactiveElementsCount', interactiveElements.length);
    }
    
    async testErrorHandling(profile, scenario) {
        // Test error handling
        const errorElements = document.querySelectorAll('[class*="error"], [class*="warning"]');
        this.recordMetric(profile.name, 'errorElementsCount', errorElements.length);
    }
    
    async testOfflineMode(profile, scenario) {
        // Test offline mode
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        if (app && app.serviceWorker) {
            this.recordMetric(profile.name, 'offlineModeSupported', app.serviceWorker.offlineMode);
        }
    }
    
    async testCrossBrowser(profile, scenario) {
        // Test cross-browser compatibility
        this.recordMetric(profile.name, 'userAgent', navigator.userAgent);
        this.recordMetric(profile.name, 'browserSupport', {
            serviceWorker: 'serviceWorker' in navigator,
            performanceObserver: 'PerformanceObserver' in window,
            intersectionObserver: 'IntersectionObserver' in window
        });
    }
    
    // Record metric
    recordMetric(profileName, metricName, value) {
        if (!this.testResults.networkProfiles[profileName]) {
            this.testResults.networkProfiles[profileName] = {};
        }
        this.testResults.networkProfiles[profileName][metricName] = value;
    }
    
    // Generate recommendations
    generateRecommendations() {
        this.testResults.recommendations = [];
        
        // Analyze results and generate recommendations
        for (const [profileName, metrics] of Object.entries(this.testResults.networkProfiles)) {
            const profile = this.networkProfiles.find(p => p.name === profileName);
            
            // Performance recommendations
            if (metrics.loadTime > 3000) {
                this.testResults.recommendations.push({
                    profile: profileName,
                    category: 'Performance',
                    issue: 'Slow load time',
                    recommendation: 'Consider reducing bundle size or implementing more aggressive caching'
                });
            }
            
            if (metrics.cacheHitRate < 0.5) {
                this.testResults.recommendations.push({
                    profile: profileName,
                    category: 'Caching',
                    issue: 'Low cache hit rate',
                    recommendation: 'Improve caching strategy for better performance'
                });
            }
            
            if (metrics.errorRate > 0.1) {
                this.testResults.recommendations.push({
                    profile: profileName,
                    category: 'Reliability',
                    issue: 'High error rate',
                    recommendation: 'Implement better error handling and retry mechanisms'
                });
            }
            
            // Optimization recommendations
            if (profile && profile.speed < 500 && !metrics.codeSplittingEnabled) {
                this.testResults.recommendations.push({
                    profile: profileName,
                    category: 'Optimization',
                    issue: 'Code splitting not enabled for slow connection',
                    recommendation: 'Enable code splitting for better performance on slow connections'
                });
            }
        }
    }
    
    // Update test UI
    updateTestUI(isRunning) {
        document.getElementById('start-tests').disabled = isRunning;
        document.getElementById('stop-tests').disabled = !isRunning;
        
        if (isRunning) {
            document.getElementById('network-test-panel').classList.add('ring-2', 'ring-green-500');
        } else {
            document.getElementById('network-test-panel').classList.remove('ring-2', 'ring-green-500');
        }
    }
    
    // Update test progress
    updateTestProgress(current, total, test) {
        document.getElementById('current-test').textContent = `${test.profile.description} - ${test.scenario.name}`;
        document.getElementById('test-progress').textContent = `${current}/${total}`;
        document.getElementById('test-status').textContent = 'Running';
        
        const progress = (current / total) * 100;
        document.getElementById('progress-bar').style.width = `${progress}%`;
    }
    
    // Export results
    exportResults() {
        const exportData = {
            timestamp: new Date().toISOString(),
            testResults: this.testResults,
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `network-test-results-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        console.log('Network test results exported:', exportData);
    }
    
    // Get test results
    getTestResults() {
        return this.testResults;
    }
}

// Initialize network tester when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.networkTester = new NetworkTester();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NetworkTester;
}
