// Cross-Browser Compatibility Testing System
// Comprehensive browser compatibility validation

class BrowserCompatibilityTester {
    constructor() {
        this.compatibilityResults = {
            browser: {},
            features: {},
            performance: {},
            recommendations: []
        };
        
        this.isTesting = false;
        this.browserInfo = this.detectBrowser();
        this.featureTests = this.setupFeatureTests();
        
        this.init();
    }
    
    init() {
        this.createCompatibilityInterface();
        this.runInitialTests();
        console.log('Browser Compatibility Tester initialized');
    }
    
    // Detect browser information
    detectBrowser() {
        const ua = navigator.userAgent;
        const browsers = {
            chrome: /Chrome\/(\d+)/,
            firefox: /Firefox\/(\d+)/,
            safari: /Safari\/(\d+)/,
            edge: /Edg\/(\d+)/,
            opera: /OPR\/(\d+)/,
            ie: /MSIE (\d+)|Trident.*rv:(\d+)/
        };
        
        for (const [browser, regex] of Object.entries(browsers)) {
            const match = ua.match(regex);
            if (match) {
                return {
                    name: browser,
                    version: match[1] || match[2],
                    userAgent: ua
                };
            }
        }
        
        return { name: 'unknown', version: 'unknown', userAgent: ua };
    }
    
    // Setup feature tests
    setupFeatureTests() {
        return {
            // Modern Web APIs
            serviceWorker: () => 'serviceWorker' in navigator,
            performanceObserver: () => 'PerformanceObserver' in window,
            intersectionObserver: () => 'IntersectionObserver' in window,
            webWorkers: () => typeof Worker !== 'undefined',
            localStorage: () => typeof Storage !== 'undefined',
            sessionStorage: () => typeof Storage !== 'undefined',
            fetch: () => 'fetch' in window,
            promises: () => typeof Promise !== 'undefined',
            asyncAwait: () => (async () => {})() instanceof Promise,
            
            // CSS Features
            cssGrid: () => CSS.supports('display', 'grid'),
            cssFlexbox: () => CSS.supports('display', 'flex'),
            cssCustomProperties: () => CSS.supports('color', 'var(--test)'),
            cssBackdropFilter: () => CSS.supports('backdrop-filter', 'blur(10px)'),
            
            // JavaScript Features
            es6Modules: () => 'noModule' in HTMLScriptElement.prototype,
            arrowFunctions: () => (() => true)(),
            destructuring: () => {
                try { const {test} = {test: true}; return true; } catch { return false; }
            },
            templateLiterals: () => `test${'works'}` === 'testworks',
            
            // Performance APIs
            requestIdleCallback: () => 'requestIdleCallback' in window,
            requestAnimationFrame: () => 'requestAnimationFrame' in window,
            performanceNow: () => 'performance' in window && 'now' in performance,
            
            // Network APIs
            connection: () => 'connection' in navigator,
            online: () => 'onLine' in navigator,
            geolocation: () => 'geolocation' in navigator,
            
            // Media APIs
            getUserMedia: () => 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices,
            webAudio: () => 'AudioContext' in window || 'webkitAudioContext' in window,
            
            // Storage APIs
            indexedDB: () => 'indexedDB' in window,
            webSQL: () => 'openDatabase' in window,
            
            // Security APIs
            crypto: () => 'crypto' in window,
            subtle: () => 'crypto' in window && 'subtle' in crypto,
            
            // File APIs
            fileReader: () => 'FileReader' in window,
            fileAPI: () => 'File' in window,
            
            // Canvas and WebGL
            canvas: () => 'HTMLCanvasElement' in window,
            webgl: () => {
                try {
                    const canvas = document.createElement('canvas');
                    return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
                } catch { return false; }
            },
            
            // Touch Events
            touchEvents: () => 'ontouchstart' in window,
            pointerEvents: () => 'onpointerdown' in window,
            
            // Device APIs
            deviceOrientation: () => 'ondeviceorientation' in window,
            deviceMotion: () => 'ondevicemotion' in window,
            vibration: () => 'vibrate' in navigator
        };
    }
    
    // Create compatibility interface
    createCompatibilityInterface() {
        const compatibilityPanel = document.createElement('div');
        compatibilityPanel.id = 'browser-compatibility-panel';
        compatibilityPanel.className = 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-50 max-w-md';
        compatibilityPanel.innerHTML = `
            <div class="mb-4">
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Browser Compatibility</h3>
                <div class="text-sm text-gray-600 mb-3">
                    <div><strong>Browser:</strong> <span id="browser-name">${this.browserInfo.name}</span></div>
                    <div><strong>Version:</strong> <span id="browser-version">${this.browserInfo.version}</span></div>
                </div>
            </div>
            
            <div class="mb-4">
                <div class="flex items-center space-x-2 mb-3">
                    <input type="checkbox" id="compatibility-toggle" class="rounded">
                    <label for="compatibility-toggle" class="text-sm text-gray-700">Enable Testing</label>
                </div>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Test Categories:</label>
                <div class="space-y-2">
                    <label class="flex items-center">
                        <input type="checkbox" id="test-web-apis" class="rounded mr-2" checked>
                        <span class="text-sm">Web APIs</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="test-css-features" class="rounded mr-2" checked>
                        <span class="text-sm">CSS Features</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="test-js-features" class="rounded mr-2" checked>
                        <span class="text-sm">JavaScript Features</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="test-performance" class="rounded mr-2" checked>
                        <span class="text-sm">Performance APIs</span>
                    </label>
                </div>
            </div>
            
            <div class="mb-4">
                <button id="start-compatibility-test" class="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 px-4 rounded text-sm font-medium">
                    Start Compatibility Test
                </button>
                <button id="stop-compatibility-test" class="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded text-sm font-medium mt-2" disabled>
                    Stop Test
                </button>
            </div>
            
            <div class="border-t pt-3">
                <h4 class="text-sm font-semibold text-gray-800 mb-2">Test Results:</h4>
                <div class="text-xs space-y-1">
                    <div class="flex justify-between">
                        <span>Supported Features:</span>
                        <span id="supported-count">0</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Unsupported Features:</span>
                        <span id="unsupported-count">0</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Compatibility Score:</span>
                        <span id="compatibility-score">0%</span>
                    </div>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div id="compatibility-progress" class="bg-indigo-600 h-2 rounded-full transition-all duration-300" style="width: 0%"></div>
                </div>
            </div>
            
            <div class="mt-3">
                <button id="export-compatibility" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded text-xs">
                    Export Results
                </button>
            </div>
        `;
        
        document.body.appendChild(compatibilityPanel);
        this.setupCompatibilityEvents();
    }
    
    // Setup compatibility event handlers
    setupCompatibilityEvents() {
        const toggle = document.getElementById('compatibility-toggle');
        const startBtn = document.getElementById('start-compatibility-test');
        const stopBtn = document.getElementById('stop-compatibility-test');
        const exportBtn = document.getElementById('export-compatibility');
        
        toggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                this.enableTesting();
            } else {
                this.disableTesting();
            }
        });
        
        startBtn.addEventListener('click', () => {
            this.startCompatibilityTest();
        });
        
        stopBtn.addEventListener('click', () => {
            this.stopCompatibilityTest();
        });
        
        exportBtn.addEventListener('click', () => {
            this.exportResults();
        });
    }
    
    // Run initial tests
    runInitialTests() {
        this.compatibilityResults.browser = this.browserInfo;
        this.updateBrowserInfo();
    }
    
    // Update browser info display
    updateBrowserInfo() {
        document.getElementById('browser-name').textContent = this.browserInfo.name;
        document.getElementById('browser-version').textContent = this.browserInfo.version;
    }
    
    // Enable testing
    enableTesting() {
        console.log('Browser compatibility testing enabled');
    }
    
    // Disable testing
    disableTesting() {
        if (this.isTesting) {
            this.stopCompatibilityTest();
        }
        console.log('Browser compatibility testing disabled');
    }
    
    // Start compatibility test
    async startCompatibilityTest() {
        if (this.isTesting) return;
        
        this.isTesting = true;
        this.compatibilityResults.features = {};
        this.compatibilityResults.performance = {};
        this.compatibilityResults.recommendations = [];
        
        const selectedCategories = this.getSelectedCategories();
        const totalTests = this.getTotalTestCount(selectedCategories);
        let completedTests = 0;
        
        this.updateCompatibilityUI(true);
        
        for (const category of selectedCategories) {
            if (!this.isTesting) break;
            
            const categoryTests = this.getCategoryTests(category);
            for (const [feature, test] of Object.entries(categoryTests)) {
                if (!this.isTesting) break;
                
                try {
                    const result = await this.runFeatureTest(feature, test);
                    this.compatibilityResults.features[feature] = result;
                } catch (error) {
                    this.compatibilityResults.features[feature] = {
                        supported: false,
                        error: error.message
                    };
                }
                
                completedTests++;
                this.updateProgress(completedTests, totalTests);
            }
        }
        
        this.calculateCompatibilityScore();
        this.generateRecommendations();
        this.updateCompatibilityUI(false);
        this.isTesting = false;
        
        console.log('Browser compatibility test completed', this.compatibilityResults);
    }
    
    // Stop compatibility test
    stopCompatibilityTest() {
        this.isTesting = false;
        this.updateCompatibilityUI(false);
        console.log('Browser compatibility test stopped');
    }
    
    // Get selected categories
    getSelectedCategories() {
        const categories = [];
        const categoryMap = {
            'test-web-apis': 'webAPIs',
            'test-css-features': 'cssFeatures',
            'test-js-features': 'jsFeatures',
            'test-performance': 'performance'
        };
        
        for (const [checkboxId, category] of Object.entries(categoryMap)) {
            const checkbox = document.getElementById(checkboxId);
            if (checkbox && checkbox.checked) {
                categories.push(category);
            }
        }
        return categories;
    }
    
    // Get total test count
    getTotalTestCount(categories) {
        let count = 0;
        for (const category of categories) {
            count += Object.keys(this.getCategoryTests(category)).length;
        }
        return count;
    }
    
    // Get category tests
    getCategoryTests(category) {
        const categoryTests = {
            webAPIs: {
                serviceWorker: this.featureTests.serviceWorker,
                performanceObserver: this.featureTests.performanceObserver,
                intersectionObserver: this.featureTests.intersectionObserver,
                webWorkers: this.featureTests.webWorkers,
                fetch: this.featureTests.fetch,
                promises: this.featureTests.promises,
                connection: this.featureTests.connection,
                indexedDB: this.featureTests.indexedDB,
                crypto: this.featureTests.crypto,
                fileReader: this.featureTests.fileReader
            },
            cssFeatures: {
                cssGrid: this.featureTests.cssGrid,
                cssFlexbox: this.featureTests.cssFlexbox,
                cssCustomProperties: this.featureTests.cssCustomProperties,
                cssBackdropFilter: this.featureTests.cssBackdropFilter
            },
            jsFeatures: {
                es6Modules: this.featureTests.es6Modules,
                arrowFunctions: this.featureTests.arrowFunctions,
                destructuring: this.featureTests.destructuring,
                templateLiterals: this.featureTests.templateLiterals,
                asyncAwait: this.featureTests.asyncAwait
            },
            performance: {
                requestIdleCallback: this.featureTests.requestIdleCallback,
                requestAnimationFrame: this.featureTests.requestAnimationFrame,
                performanceNow: this.featureTests.performanceNow
            }
        };
        
        return categoryTests[category] || {};
    }
    
    // Run feature test
    async runFeatureTest(feature, test) {
        try {
            const supported = test();
            return {
                supported: supported,
                category: this.getFeatureCategory(feature),
                browser: this.browserInfo.name,
                version: this.browserInfo.version
            };
        } catch (error) {
            return {
                supported: false,
                error: error.message,
                category: this.getFeatureCategory(feature),
                browser: this.browserInfo.name,
                version: this.browserInfo.version
            };
        }
    }
    
    // Get feature category
    getFeatureCategory(feature) {
        const categories = {
            serviceWorker: 'Web APIs',
            performanceObserver: 'Web APIs',
            intersectionObserver: 'Web APIs',
            webWorkers: 'Web APIs',
            fetch: 'Web APIs',
            promises: 'Web APIs',
            connection: 'Web APIs',
            indexedDB: 'Web APIs',
            crypto: 'Web APIs',
            fileReader: 'Web APIs',
            cssGrid: 'CSS Features',
            cssFlexbox: 'CSS Features',
            cssCustomProperties: 'CSS Features',
            cssBackdropFilter: 'CSS Features',
            es6Modules: 'JavaScript Features',
            arrowFunctions: 'JavaScript Features',
            destructuring: 'JavaScript Features',
            templateLiterals: 'JavaScript Features',
            asyncAwait: 'JavaScript Features',
            requestIdleCallback: 'Performance APIs',
            requestAnimationFrame: 'Performance APIs',
            performanceNow: 'Performance APIs'
        };
        
        return categories[feature] || 'Unknown';
    }
    
    // Calculate compatibility score
    calculateCompatibilityScore() {
        const features = this.compatibilityResults.features;
        const totalFeatures = Object.keys(features).length;
        const supportedFeatures = Object.values(features).filter(f => f.supported).length;
        
        const score = totalFeatures > 0 ? (supportedFeatures / totalFeatures) * 100 : 0;
        
        this.compatibilityResults.performance = {
            totalFeatures: totalFeatures,
            supportedFeatures: supportedFeatures,
            unsupportedFeatures: totalFeatures - supportedFeatures,
            compatibilityScore: Math.round(score)
        };
        
        this.updateCompatibilityDisplay();
    }
    
    // Update compatibility display
    updateCompatibilityDisplay() {
        const perf = this.compatibilityResults.performance;
        document.getElementById('supported-count').textContent = perf.supportedFeatures || 0;
        document.getElementById('unsupported-count').textContent = perf.unsupportedFeatures || 0;
        document.getElementById('compatibility-score').textContent = `${perf.compatibilityScore || 0}%`;
        
        const progress = perf.compatibilityScore || 0;
        document.getElementById('compatibility-progress').style.width = `${progress}%`;
    }
    
    // Update progress
    updateProgress(completed, total) {
        const progress = (completed / total) * 100;
        document.getElementById('compatibility-progress').style.width = `${progress}%`;
    }
    
    // Generate recommendations
    generateRecommendations() {
        this.compatibilityResults.recommendations = [];
        
        const features = this.compatibilityResults.features;
        const browser = this.browserInfo.name;
        const version = this.browserInfo.version;
        
        // Check for critical missing features
        const criticalFeatures = ['fetch', 'promises', 'localStorage'];
        for (const feature of criticalFeatures) {
            if (features[feature] && !features[feature].supported) {
                this.compatibilityResults.recommendations.push({
                    type: 'critical',
                    feature: feature,
                    message: `${feature} is not supported in ${browser} ${version}. Consider using polyfills.`
                });
            }
        }
        
        // Check for performance features
        const performanceFeatures = ['requestAnimationFrame', 'performanceNow'];
        for (const feature of performanceFeatures) {
            if (features[feature] && !features[feature].supported) {
                this.compatibilityResults.recommendations.push({
                    type: 'performance',
                    feature: feature,
                    message: `${feature} is not supported. Performance may be degraded.`
                });
            }
        }
        
        // Check for modern features
        const modernFeatures = ['serviceWorker', 'intersectionObserver', 'cssGrid'];
        for (const feature of modernFeatures) {
            if (features[feature] && !features[feature].supported) {
                this.compatibilityResults.recommendations.push({
                    type: 'modern',
                    feature: feature,
                    message: `${feature} is not supported. Some features may not work as expected.`
                });
            }
        }
    }
    
    // Update compatibility UI
    updateCompatibilityUI(isTesting) {
        document.getElementById('start-compatibility-test').disabled = isTesting;
        document.getElementById('stop-compatibility-test').disabled = !isTesting;
        
        if (isTesting) {
            document.getElementById('browser-compatibility-panel').classList.add('ring-2', 'ring-indigo-500');
        } else {
            document.getElementById('browser-compatibility-panel').classList.remove('ring-2', 'ring-indigo-500');
        }
    }
    
    // Export results
    exportResults() {
        const exportData = {
            timestamp: new Date().toISOString(),
            compatibilityResults: this.compatibilityResults,
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `browser-compatibility-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        console.log('Browser compatibility results exported:', exportData);
    }
    
    // Get compatibility results
    getCompatibilityResults() {
        return this.compatibilityResults;
    }
}

// Initialize browser compatibility tester when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.browserCompatibilityTester = new BrowserCompatibilityTester();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BrowserCompatibilityTester;
}
