// Mobile Device Testing and Optimization System
// Comprehensive mobile device validation and optimization

class MobileDeviceTester {
    constructor() {
        this.mobileResults = {
            device: {},
            touch: {},
            performance: {},
            responsive: {},
            features: {},
            recommendations: []
        };
        
        this.isTesting = false;
        this.deviceInfo = this.detectDevice();
        this.touchTests = this.setupTouchTests();
        
        this.init();
    }
    
    init() {
        this.createMobileInterface();
        this.runInitialTests();
        console.log('Mobile Device Tester initialized');
    }
    
    // Detect device information
    detectDevice() {
        const ua = navigator.userAgent;
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
        const isTablet = /iPad|Android(?=.*\bMobile\b)/i.test(ua);
        const isPhone = isMobile && !isTablet;
        
        return {
            isMobile: isMobile,
            isTablet: isTablet,
            isPhone: isPhone,
            screenWidth: window.innerWidth,
            screenHeight: window.innerHeight,
            pixelRatio: window.devicePixelRatio || 1,
            orientation: this.getOrientation(),
            userAgent: ua,
            platform: this.getPlatform(),
            touchSupport: 'ontouchstart' in window,
            pointerSupport: 'onpointerdown' in window
        };
    }
    
    // Get device orientation
    getOrientation() {
        if (window.screen && window.screen.orientation) {
            return window.screen.orientation.type;
        }
        return window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
    }
    
    // Get platform
    getPlatform() {
        const ua = navigator.userAgent;
        if (/Android/i.test(ua)) return 'Android';
        if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
        if (/Windows/i.test(ua)) return 'Windows';
        if (/Mac/i.test(ua)) return 'macOS';
        if (/Linux/i.test(ua)) return 'Linux';
        return 'Unknown';
    }
    
    // Setup touch tests
    setupTouchTests() {
        return {
            touchEvents: () => 'ontouchstart' in window,
            touchAction: () => CSS.supports('touch-action', 'manipulation'),
            pointerEvents: () => 'onpointerdown' in window,
            gestureEvents: () => 'ongesturestart' in window,
            vibration: () => 'vibrate' in navigator,
            deviceOrientation: () => 'ondeviceorientation' in window,
            deviceMotion: () => 'ondevicemotion' in window,
            fullscreen: () => 'requestFullscreen' in document.documentElement,
            webkitFullscreen: () => 'webkitRequestFullscreen' in document.documentElement,
            mozFullscreen: () => 'mozRequestFullScreen' in document.documentElement,
            msFullscreen: () => 'msRequestFullscreen' in document.documentElement
        };
    }
    
    // Create mobile interface
    createMobileInterface() {
        const mobilePanel = document.createElement('div');
        mobilePanel.id = 'mobile-device-panel';
        mobilePanel.className = 'fixed bottom-4 right-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-50 max-w-sm';
        mobilePanel.innerHTML = `
            <div class="mb-4">
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Mobile Device Tester</h3>
                <div class="text-sm text-gray-600 mb-3">
                    <div><strong>Device:</strong> <span id="device-type">${this.deviceInfo.isMobile ? (this.deviceInfo.isTablet ? 'Tablet' : 'Phone') : 'Desktop'}</span></div>
                    <div><strong>Screen:</strong> <span id="screen-size">${this.deviceInfo.screenWidth}x${this.deviceInfo.screenHeight}</span></div>
                    <div><strong>Platform:</strong> <span id="platform">${this.deviceInfo.platform}</span></div>
                </div>
            </div>
            
            <div class="mb-4">
                <div class="flex items-center space-x-2 mb-3">
                    <input type="checkbox" id="mobile-test-toggle" class="rounded">
                    <label for="mobile-test-toggle" class="text-sm text-gray-700">Enable Testing</label>
                </div>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Test Categories:</label>
                <div class="space-y-2">
                    <label class="flex items-center">
                        <input type="checkbox" id="test-touch" class="rounded mr-2" checked>
                        <span class="text-sm">Touch Interface</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="test-responsive" class="rounded mr-2" checked>
                        <span class="text-sm">Responsive Design</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="test-performance" class="rounded mr-2" checked>
                        <span class="text-sm">Mobile Performance</span>
                    </label>
                    <label class="flex items-center">
                        <input type="checkbox" id="test-features" class="rounded mr-2" checked>
                        <span class="text-sm">Mobile Features</span>
                    </label>
                </div>
            </div>
            
            <div class="mb-4">
                <button id="start-mobile-test" class="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded text-sm font-medium">
                    Start Mobile Test
                </button>
                <button id="stop-mobile-test" class="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded text-sm font-medium mt-2" disabled>
                    Stop Test
                </button>
            </div>
            
            <div class="border-t pt-3">
                <h4 class="text-sm font-semibold text-gray-800 mb-2">Test Results:</h4>
                <div class="text-xs space-y-1">
                    <div class="flex justify-between">
                        <span>Touch Support:</span>
                        <span id="touch-support">${this.deviceInfo.touchSupport ? 'Yes' : 'No'}</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Responsive Score:</span>
                        <span id="responsive-score">0%</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Mobile Score:</span>
                        <span id="mobile-score">0%</span>
                    </div>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div id="mobile-progress" class="bg-green-600 h-2 rounded-full transition-all duration-300" style="width: 0%"></div>
                </div>
            </div>
            
            <div class="mt-3">
                <button id="export-mobile" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded text-xs">
                    Export Results
                </button>
            </div>
        `;
        
        document.body.appendChild(mobilePanel);
        this.setupMobileEvents();
    }
    
    // Setup mobile event handlers
    setupMobileEvents() {
        const toggle = document.getElementById('mobile-test-toggle');
        const startBtn = document.getElementById('start-mobile-test');
        const stopBtn = document.getElementById('stop-mobile-test');
        const exportBtn = document.getElementById('export-mobile');
        
        toggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                this.enableTesting();
            } else {
                this.disableTesting();
            }
        });
        
        startBtn.addEventListener('click', () => {
            this.startMobileTest();
        });
        
        stopBtn.addEventListener('click', () => {
            this.stopMobileTest();
        });
        
        exportBtn.addEventListener('click', () => {
            this.exportResults();
        });
        
        // Listen for orientation changes
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.deviceInfo.orientation = this.getOrientation();
                this.deviceInfo.screenWidth = window.innerWidth;
                this.deviceInfo.screenHeight = window.innerHeight;
                this.updateDeviceInfo();
            }, 100);
        });
        
        // Listen for resize events
        window.addEventListener('resize', () => {
            this.deviceInfo.screenWidth = window.innerWidth;
            this.deviceInfo.screenHeight = window.innerHeight;
            this.updateDeviceInfo();
        });
    }
    
    // Run initial tests
    runInitialTests() {
        this.mobileResults.device = this.deviceInfo;
        this.updateDeviceInfo();
    }
    
    // Update device info display
    updateDeviceInfo() {
        document.getElementById('device-type').textContent = this.deviceInfo.isMobile ? (this.deviceInfo.isTablet ? 'Tablet' : 'Phone') : 'Desktop';
        document.getElementById('screen-size').textContent = `${this.deviceInfo.screenWidth}x${this.deviceInfo.screenHeight}`;
        document.getElementById('platform').textContent = this.deviceInfo.platform;
        document.getElementById('touch-support').textContent = this.deviceInfo.touchSupport ? 'Yes' : 'No';
    }
    
    // Enable testing
    enableTesting() {
        console.log('Mobile device testing enabled');
    }
    
    // Disable testing
    disableTesting() {
        if (this.isTesting) {
            this.stopMobileTest();
        }
        console.log('Mobile device testing disabled');
    }
    
    // Start mobile test
    async startMobileTest() {
        if (this.isTesting) return;
        
        this.isTesting = true;
        this.mobileResults.touch = {};
        this.mobileResults.responsive = {};
        this.mobileResults.performance = {};
        this.mobileResults.features = {};
        this.mobileResults.recommendations = [];
        
        const selectedCategories = this.getSelectedCategories();
        const totalTests = this.getTotalTestCount(selectedCategories);
        let completedTests = 0;
        
        this.updateMobileUI(true);
        
        for (const category of selectedCategories) {
            if (!this.isTesting) break;
            
            const categoryTests = this.getCategoryTests(category);
            for (const [testName, test] of Object.entries(categoryTests)) {
                if (!this.isTesting) break;
                
                try {
                    const result = await this.runMobileTest(testName, test, category);
                    this.mobileResults[category][testName] = result;
                } catch (error) {
                    this.mobileResults[category][testName] = {
                        passed: false,
                        error: error.message
                    };
                }
                
                completedTests++;
                this.updateProgress(completedTests, totalTests);
            }
        }
        
        this.calculateMobileScore();
        this.generateRecommendations();
        this.updateMobileUI(false);
        this.isTesting = false;
        
        console.log('Mobile device test completed', this.mobileResults);
    }
    
    // Stop mobile test
    stopMobileTest() {
        this.isTesting = false;
        this.updateMobileUI(false);
        console.log('Mobile device test stopped');
    }
    
    // Get selected categories
    getSelectedCategories() {
        const categories = [];
        const categoryMap = {
            'test-touch': 'touch',
            'test-responsive': 'responsive',
            'test-performance': 'performance',
            'test-features': 'features'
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
            touch: {
                touchEvents: this.touchTests.touchEvents,
                touchAction: this.touchTests.touchAction,
                pointerEvents: this.touchTests.pointerEvents,
                gestureEvents: this.touchTests.gestureEvents,
                vibration: this.touchTests.vibration
            },
            responsive: {
                viewport: () => this.testViewport(),
                breakpoints: () => this.testBreakpoints(),
                flexibleLayout: () => this.testFlexibleLayout(),
                touchTargets: () => this.testTouchTargets()
            },
            performance: {
                memoryUsage: () => this.testMemoryUsage(),
                frameRate: () => this.testFrameRate(),
                networkOptimization: () => this.testNetworkOptimization(),
                batteryOptimization: () => this.testBatteryOptimization()
            },
            features: {
                deviceOrientation: this.touchTests.deviceOrientation,
                deviceMotion: this.touchTests.deviceMotion,
                fullscreen: () => this.testFullscreen(),
                geolocation: () => 'geolocation' in navigator,
                camera: () => 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices
            }
        };
        
        return categoryTests[category] || {};
    }
    
    // Run mobile test
    async runMobileTest(testName, test, category) {
        try {
            const result = test();
            return {
                passed: result,
                category: category,
                device: this.deviceInfo,
                timestamp: Date.now()
            };
        } catch (error) {
            return {
                passed: false,
                error: error.message,
                category: category,
                device: this.deviceInfo,
                timestamp: Date.now()
            };
        }
    }
    
    // Test viewport
    testViewport() {
        const viewport = document.querySelector('meta[name="viewport"]');
        return viewport && viewport.content.includes('width=device-width');
    }
    
    // Test breakpoints
    testBreakpoints() {
        const breakpoints = [320, 768, 1024, 1440];
        const currentWidth = window.innerWidth;
        return breakpoints.some(bp => Math.abs(currentWidth - bp) < 50);
    }
    
    // Test flexible layout
    testFlexibleLayout() {
        const flexibleElements = document.querySelectorAll('[class*="flex"], [class*="grid"]');
        return flexibleElements.length > 0;
    }
    
    // Test touch targets
    testTouchTargets() {
        const touchTargets = document.querySelectorAll('button, a, input, select');
        let validTargets = 0;
        
        touchTargets.forEach(target => {
            const rect = target.getBoundingClientRect();
            if (rect.width >= 44 && rect.height >= 44) {
                validTargets++;
            }
        });
        
        return touchTargets.length > 0 ? validTargets / touchTargets.length > 0.8 : false;
    }
    
    // Test memory usage
    testMemoryUsage() {
        if ('memory' in performance) {
            const memory = performance.memory;
            const usedMB = memory.usedJSHeapSize / (1024 * 1024);
            return usedMB < 50; // Less than 50MB is good for mobile
        }
        return true; // Assume good if can't measure
    }
    
    // Test frame rate
    testFrameRate() {
        return new Promise((resolve) => {
            let frameCount = 0;
            let startTime = performance.now();
            
            const measureFrame = () => {
                frameCount++;
                if (frameCount >= 30) {
                    const endTime = performance.now();
                    const fps = (frameCount / (endTime - startTime)) * 1000;
                    resolve(fps >= 30); // 30+ FPS is good for mobile
                } else {
                    requestAnimationFrame(measureFrame);
                }
            };
            
            requestAnimationFrame(measureFrame);
        });
    }
    
    // Test network optimization
    testNetworkOptimization() {
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        return app && (app.isSlowConnection || app.isMediumConnection || app.isFastConnection);
    }
    
    // Test battery optimization
    testBatteryOptimization() {
        // Check if battery optimization features are enabled
        const app = window.Alpine && window.Alpine.store ? window.Alpine.store('app') : null;
        return app && (app.serviceWorker && app.serviceWorker.registered);
    }
    
    // Test fullscreen
    testFullscreen() {
        return this.touchTests.fullscreen() || 
               this.touchTests.webkitFullscreen() || 
               this.touchTests.mozFullscreen() || 
               this.touchTests.msFullscreen();
    }
    
    // Calculate mobile score
    calculateMobileScore() {
        let totalTests = 0;
        let passedTests = 0;
        
        for (const category of ['touch', 'responsive', 'performance', 'features']) {
            const tests = this.mobileResults[category];
            for (const [testName, result] of Object.entries(tests)) {
                totalTests++;
                if (result.passed) {
                    passedTests++;
                }
            }
        }
        
        const mobileScore = totalTests > 0 ? (passedTests / totalTests) * 100 : 0;
        
        this.mobileResults.performance = {
            ...this.mobileResults.performance,
            totalTests: totalTests,
            passedTests: passedTests,
            mobileScore: Math.round(mobileScore)
        };
        
        this.updateMobileDisplay();
    }
    
    // Update mobile display
    updateMobileDisplay() {
        const perf = this.mobileResults.performance;
        document.getElementById('mobile-score').textContent = `${perf.mobileScore || 0}%`;
        
        // Calculate responsive score
        const responsiveTests = this.mobileResults.responsive || {};
        const responsivePassed = Object.values(responsiveTests).filter(r => r.passed).length;
        const responsiveTotal = Object.keys(responsiveTests).length;
        const responsiveScore = responsiveTotal > 0 ? (responsivePassed / responsiveTotal) * 100 : 0;
        document.getElementById('responsive-score').textContent = `${Math.round(responsiveScore)}%`;
        
        const progress = perf.mobileScore || 0;
        document.getElementById('mobile-progress').style.width = `${progress}%`;
    }
    
    // Update progress
    updateProgress(completed, total) {
        const progress = (completed / total) * 100;
        document.getElementById('mobile-progress').style.width = `${progress}%`;
    }
    
    // Generate recommendations
    generateRecommendations() {
        this.mobileResults.recommendations = [];
        
        // Touch interface recommendations
        const touchTests = this.mobileResults.touch || {};
        if (touchTests.touchEvents && !touchTests.touchEvents.passed) {
            this.mobileResults.recommendations.push({
                category: 'Touch Interface',
                issue: 'Touch events not supported',
                recommendation: 'Add touch event listeners for better mobile interaction'
            });
        }
        
        // Responsive design recommendations
        const responsiveTests = this.mobileResults.responsive || {};
        if (responsiveTests.viewport && !responsiveTests.viewport.passed) {
            this.mobileResults.recommendations.push({
                category: 'Responsive Design',
                issue: 'Viewport meta tag missing',
                recommendation: 'Add viewport meta tag for proper mobile rendering'
            });
        }
        
        if (responsiveTests.touchTargets && !responsiveTests.touchTargets.passed) {
            this.mobileResults.recommendations.push({
                category: 'Responsive Design',
                issue: 'Touch targets too small',
                recommendation: 'Ensure touch targets are at least 44x44 pixels'
            });
        }
        
        // Performance recommendations
        const performanceTests = this.mobileResults.performance || {};
        if (performanceTests.memoryUsage && !performanceTests.memoryUsage.passed) {
            this.mobileResults.recommendations.push({
                category: 'Performance',
                issue: 'High memory usage',
                recommendation: 'Optimize memory usage for mobile devices'
            });
        }
        
        if (performanceTests.frameRate && !performanceTests.frameRate.passed) {
            this.mobileResults.recommendations.push({
                category: 'Performance',
                issue: 'Low frame rate',
                recommendation: 'Optimize animations and rendering for mobile'
            });
        }
    }
    
    // Update mobile UI
    updateMobileUI(isTesting) {
        document.getElementById('start-mobile-test').disabled = isTesting;
        document.getElementById('stop-mobile-test').disabled = !isTesting;
        
        if (isTesting) {
            document.getElementById('mobile-device-panel').classList.add('ring-2', 'ring-green-500');
        } else {
            document.getElementById('mobile-device-panel').classList.remove('ring-2', 'ring-green-500');
        }
    }
    
    // Export results
    exportResults() {
        const exportData = {
            timestamp: new Date().toISOString(),
            mobileResults: this.mobileResults,
            userAgent: navigator.userAgent,
            url: window.location.href
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `mobile-device-test-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        console.log('Mobile device test results exported:', exportData);
    }
    
    // Get mobile results
    getMobileResults() {
        return this.mobileResults;
    }
}

// Initialize mobile device tester when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.mobileDeviceTester = new MobileDeviceTester();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MobileDeviceTester;
}
