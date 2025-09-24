// Self-Optimizing Frontend App - Main JavaScript
// This file contains the core functionality for speed detection and optimization

// Alpine.js component for the main app
function app() {
    return {
        // Connection state
        connectionSpeed: 'Unknown',
        optimizationLevel: 'Auto',
        lastUpdated: 'Never',
        connectionStatus: {
            color: 'bg-gray-400',
            text: 'Checking...'
        },
        
        // UI state
        lightweightMode: false,
        statusPanelOpen: false,
        feedbackPanelOpen: false,
        
        // Loading states (Task 6.2)
        loadingStates: {
            initial: false,
            optimization: false,
            features: false,
            content: false,
            images: false,
            animations: false,
            charts: false,
            modules: false
        },
        loadingProgress: {
            current: 0,
            total: 0,
            percentage: 0,
            stage: 'initializing'
        },
        
        // User feedback system (Task 6.3)
        feedback: {
            notifications: [],
            currentFeedback: null,
            feedbackHistory: [],
            showFeedback: false,
            feedbackType: 'info' // info, success, warning, error
        },
        
        // Settings panel (Task 6.4)
        settings: {
            panelOpen: false,
            manualMode: false,
            overrides: {
                connectionSpeed: null, // null = auto, 'slow', 'medium', 'fast'
                optimizationLevel: null, // null = auto, 'Slow', 'Medium', 'Fast'
                enableCodeSplitting: null, // null = auto, true, false
                enableLazyLoading: null, // null = auto, true, false
                enableCaching: null, // null = auto, true, false
                enableBundleOptimization: null, // null = auto, true, false
                enableResourceHints: null, // null = auto, true, false
                enableServiceWorker: null, // null = auto, true, false
                enableAnimations: null, // null = auto, true, false
                enableImages: null, // null = auto, true, false
                enableCharts: null, // null = auto, true, false
                enableAdvancedFeatures: null // null = auto, true, false
            },
            preferences: {
                showFeedback: true,
                showLoadingStates: true,
                showPerformanceMetrics: true,
                autoOptimize: true,
                saveSettings: true
            }
        },
        
        // Accessibility features (Task 6.5)
        accessibility: {
            panelOpen: false,
            features: {
                highContrast: false,
                reducedMotion: false,
                largeText: false,
                screenReader: false,
                keyboardNavigation: true,
                focusIndicators: true,
                skipLinks: true,
                ariaLabels: true,
                semanticHTML: true,
                colorBlindSupport: false
            },
            preferences: {
                announceChanges: true,
                announceLoading: true,
                announceErrors: true,
                announceSuccess: true,
                autoFocus: true,
                tabOrder: 'logical',
                focusTrap: true
            },
            shortcuts: {
                toggleHighContrast: 'Alt+H',
                toggleReducedMotion: 'Alt+M',
                toggleLargeText: 'Alt+T',
                skipToContent: 'Alt+S',
                openAccessibility: 'Alt+A',
                openSettings: 'Alt+O'
            }
        },
        
        // Progressive disclosure (Task 6.6)
        progressiveDisclosure: {
            panelOpen: false,
            levels: {
                essential: {
                    name: 'Essential',
                    description: 'Core functionality only',
                    features: ['connection-info', 'speed-controls', 'basic-status'],
                    maxItems: 3,
                    showDetails: false,
                    showImages: false,
                    showAnimations: false,
                    showCharts: false
                },
                basic: {
                    name: 'Basic',
                    description: 'Essential + basic features',
                    features: ['connection-info', 'speed-controls', 'basic-status', 'image-gallery', 'content-loading'],
                    maxItems: 5,
                    showDetails: true,
                    showImages: true,
                    showAnimations: false,
                    showCharts: false
                },
                enhanced: {
                    name: 'Enhanced',
                    description: 'All features with optimizations',
                    features: ['connection-info', 'speed-controls', 'basic-status', 'image-gallery', 'content-loading', 'animations', '3g-features'],
                    maxItems: 7,
                    showDetails: true,
                    showImages: true,
                    showAnimations: true,
                    showCharts: true
                },
                full: {
                    name: 'Full',
                    description: 'Complete experience',
                    features: ['connection-info', 'speed-controls', 'basic-status', 'image-gallery', 'content-loading', 'animations', '3g-features', 'app-info', 'quick-links'],
                    maxItems: 9,
                    showDetails: true,
                    showImages: true,
                    showAnimations: true,
                    showCharts: true
                }
            },
            currentLevel: 'enhanced',
            autoAdjust: true,
            userOverride: false,
            preferences: {
                showProgressiveIndicator: true,
                showLevelDescription: true,
                allowManualOverride: true,
                rememberUserChoice: true
            }
        },

        // Production monitoring (Task 7.2)
        productionMonitoring: {
            enabled: false,
            monitor: null,
            dashboard: null,
            metrics: {
                webVitals: {},
                performanceScore: 0,
                errorCount: 0,
                sessionDuration: 0,
                lastUpdate: null
            },
            preferences: {
                showDashboard: false,
                enableAlerts: true,
                enableCharts: true,
                updateInterval: 5000
            }
        },

        // Optimization analytics (Task 7.4)
        optimizationAnalytics: {
            enabled: false,
            analytics: null,
            dashboard: null,
            metrics: {
                effectiveness: {},
                userEngagement: {},
                conversionRate: {},
                optimizationImpact: {}
            },
            preferences: {
                showDashboard: false,
                enableRealTimeAnalytics: true,
                enableUserBehaviorTracking: true,
                enableOptimizationEffectiveness: true,
                enableA_BTesting: true,
                updateInterval: 10000
            }
        },

        // Help system (Task 7.6)
        helpSystem: {
            enabled: false,
            system: null,
            preferences: {
                showTooltips: true,
                enableContextualHelp: true,
                enableGuidedTour: true,
                enableHelpPanel: true,
                enableKeyboardShortcuts: true
            }
        },
        
        // Advanced analytics (AWP Next)
        advancedAnalytics: {
            enabled: false,
            monitor: null,
            dashboard: null
        },
        
        // Mobile enhancements
        isMobile: false,
        mobileMenuOpen: false,
        currentSection: 'home',
        showPullToRefresh: false,
        isLoading: false,
        touchStartY: 0,
        touchStartX: 0,
        
        // UI state variables
        statusPanelOpen: false,
        feedbackPanelOpen: false,
        settingsPanelOpen: false,
        accessibilityPanelOpen: false,
        progressiveDisclosurePanelOpen: false,
        productionDashboardOpen: false,
        optimizationAnalyticsDashboardOpen: false,
        helpSystemOpen: false,
        headerMenuOpen: false,
        testingPanelOpen: false, // Side panel for testing tools
        
        // Testing sections state - all hidden by default
        testingSections: {
            speedSimulator: false,
            optimizationValidator: false,
            networkTester: false,
            mobileDeviceTester: false,
            browserCompatibility: false
        },
        
        // Advanced caching system (AWP Next)
        advancedCaching: {
            enabled: false,
            system: null,
            stats: null
        },
        
        // Automated testing framework (AWP Next)
        automatedTesting: {
            enabled: false,
            framework: null,
            results: null
        },
        
        // Enhanced deployment pipeline (AWP Next)
        enhancedDeployment: {
            enabled: false,
            pipeline: null,
            status: null
        },

        // Code splitting state (Task 4.1)
        loadedModules: {
            essential: false,
            core: false,
            enhanced: false
        },
        coreFeaturesEnabled: false,
        enhancedFeaturesEnabled: false,

        // Lazy loading state (Task 4.2)
        lazyLoadedComponents: {
            animations: false,
            charts: false,
            advancedFeatures: false,
            nonCriticalUI: false
        },
        intersectionObserver: null,
        lazyLoadThreshold: 0.1, // Default threshold

        // Caching strategies state (Task 4.3)
        cacheStrategies: {
            slow: {
                cacheTime: 24 * 60 * 60 * 1000, // 24 hours
                maxCacheSize: 50 * 1024 * 1024, // 50MB
                aggressiveCaching: true,
                preloadCritical: true
            },
            medium: {
                cacheTime: 4 * 60 * 60 * 1000, // 4 hours
                maxCacheSize: 25 * 1024 * 1024, // 25MB
                aggressiveCaching: false,
                preloadCritical: true
            },
            fast: {
                cacheTime: 30 * 60 * 1000, // 30 minutes
                maxCacheSize: 10 * 1024 * 1024, // 10MB
                aggressiveCaching: false,
                preloadCritical: false
            }
        },
        cache: new Map(),
        currentCacheStrategy: null,

        // Bundle optimization state (Task 4.4)
        bundleOptimization: {
            slow: {
                maxBundleSize: 50 * 1024, // 50KB
                features: ['essential', 'basic'],
                compression: 'aggressive',
                minify: true
            },
            medium: {
                maxBundleSize: 150 * 1024, // 150KB
                features: ['essential', 'basic', 'core'],
                compression: 'standard',
                minify: true
            },
            fast: {
                maxBundleSize: 500 * 1024, // 500KB
                features: ['essential', 'basic', 'core', 'enhanced'],
                compression: 'light',
                minify: false
            }
        },
        currentBundleConfig: null,
        bundleSize: 0,

        // Resource hints state (Task 4.5)
        resourceHints: {
            slow: {
                preloadCritical: true,
                preloadCore: false,
                prefetchNext: false,
                prefetchImages: false,
                maxPreloadSize: 10 * 1024, // 10KB
                preloadDelay: 0 // Immediate
            },
            medium: {
                preloadCritical: true,
                preloadCore: true,
                prefetchNext: false,
                prefetchImages: true,
                maxPreloadSize: 50 * 1024, // 50KB
                preloadDelay: 100 // 100ms delay
            },
            fast: {
                preloadCritical: true,
                preloadCore: true,
                prefetchNext: true,
                prefetchImages: true,
                maxPreloadSize: 200 * 1024, // 200KB
                preloadDelay: 500 // 500ms delay
            }
        },
        currentResourceHintConfig: null,
        preloadedResources: new Set(),

        // Service worker state (Task 4.6)
        serviceWorker: {
            registered: false,
            strategy: 'medium',
            offlineMode: false,
            backgroundSync: false
        },

        // Super-efficient speed detection configuration (3G optimized)
        speedTestConfig: {
            testSizes: [256, 512], // Minimal sizes for 3G
            timeout: 3000, // Shorter timeout for 3G
            useImageTest: true, // Use tiny image for realistic test
            retries: 2 // Fewer retries for faster detection
        },

        // Web Worker for speed testing
        speedWorker: null,
        workerSupported: false,
        speedTestRunning: false,
        currentLevel: 'unknown',

        // 3G-optimized speed classification system
        speedClassification: {
            'very-slow': {
                name: 'Very Slow (2G)',
                threshold: { min: 0, max: 0.1 },
                maxImageQuality: 0.3,
                enableAnimations: false,
                enableEffects: false,
                lazyLoadThreshold: 0.05,
                preloadResources: false,
                compressionLevel: 'maximum',
                description: '2G/EDGE connection - minimal features'
            },
            slow: {
                name: 'Slow (3G Basic)',
                threshold: { min: 0.1, max: 0.8 },
                maxImageQuality: 0.5,
                enableAnimations: false,
                enableEffects: false,
                lazyLoadThreshold: 0.1,
                preloadResources: false,
                compressionLevel: 'high',
                description: 'Basic 3G connection - optimized for speed'
            },
            medium: {
                name: 'Medium (3G HSPA)',
                threshold: { min: 0.8, max: 2.0 },
                maxImageQuality: 0.75,
                enableAnimations: true,
                enableEffects: false,
                lazyLoadThreshold: 0.3,
                preloadResources: true,
                compressionLevel: 'medium',
                description: 'Good 3G connection - balanced features'
            },
            fast: {
                name: 'Fast (4G/LTE)',
                threshold: { min: 2.0, max: Infinity },
                maxImageQuality: 1.0,
                enableAnimations: true,
                enableEffects: true,
                lazyLoadThreshold: 0.5,
                preloadResources: true,
                compressionLevel: 'low',
                description: '4G/LTE connection - full features'
            },
            unknown: {
                name: 'Unknown',
                threshold: { min: 0, max: Infinity },
                maxImageQuality: 0.75,
                enableAnimations: true,
                enableEffects: false,
                lazyLoadThreshold: 0.3,
                preloadResources: false,
                compressionLevel: 'medium',
                description: 'Connection speed unknown - using defaults'
            }
        },

        // Legacy optimization levels for backward compatibility
        optimizationLevels: {
            slow: {
                name: 'Slow',
                maxImageQuality: 0.5,
                enableAnimations: false,
                enableEffects: false,
                lazyLoadThreshold: 0.1
            },
            medium: {
                name: 'Medium',
                maxImageQuality: 0.75,
                enableAnimations: true,
                enableEffects: false,
                lazyLoadThreshold: 0.3
            },
            fast: {
                name: 'Fast',
                maxImageQuality: 1.0,
                enableAnimations: true,
                enableEffects: true,
                lazyLoadThreshold: 0.5
            }
        },

        init() {
            console.log('Initializing self-optimizing frontend app...');
            
            // Initialize mobile features first
            this.initMobileFeatures();
            
            // Start with 3G-optimized settings immediately (non-blocking)
            this.apply3GOptimizations();
            
            // Initialize speed worker (non-blocking)
            this.initializeSpeedWorker();
            
            // Non-blocking connection detection
            this.detectConnectionSpeedNonBlocking();
            
            // Setup monitoring (non-blocking)
            this.setupSpeedMonitoring();
            
            // Alpine.js specific initialization
            setTimeout(() => {
                console.log('Alpine.js DOM ready');
                this.updateDisplay();
                
                // Initialize lazy loading (Task 4.2)
                this.initLazyLoading();
                
                // Initialize caching strategy (Task 4.3)
                this.initCachingStrategy();
                
                // Initialize bundle optimization (Task 4.4)
                this.initBundleOptimization();
                
                // Initialize resource hints (Task 4.5)
                this.initResourceHints();
                
                // Initialize service worker (Task 4.6)
                this.initServiceWorker();
                
                // Start loading sequence (Task 6.2) - DISABLED to prevent modal
                // this.startLoadingSequence();
                
                // Load saved settings (Task 6.4)
                this.loadSettings();
                
                // Initialize accessibility features (Task 6.5)
                this.detectAccessibilityNeeds();
                this.loadAccessibilitySettings();
                this.setupKeyboardShortcuts();
                this.setupAutoFocus();
                this.setupTabOrder();
                
                // Initialize progressive disclosure (Task 6.6)
                this.loadProgressiveDisclosureSettings();
                this.autoAdjustProgressiveDisclosure();
                this.applyProgressiveDisclosure();
                
                // Initialize production monitoring (Task 7.2)
                this.loadProductionMonitoringSettings();
                this.initProductionMonitoring();
                
                // Initialize optimization analytics (Task 7.4)
                this.loadOptimizationAnalyticsSettings();
                this.initOptimizationAnalytics();
                
                // Initialize help system (Task 7.6)
                this.loadHelpSystemSettings();
                this.initHelpSystem();
                
                // Initialize advanced analytics (AWP Next)
                this.initAdvancedAnalytics();
                
                // Initialize advanced caching system (AWP Next)
                this.initAdvancedCaching();
                
                // Initialize automated testing framework (AWP Next)
                this.initAutomatedTesting();
                
                // Initialize enhanced deployment pipeline (AWP Next)
                this.initEnhancedDeployment();
                
                // Start metrics updates
                setInterval(() => {
                    this.updateProductionMetrics();
                    this.updateOptimizationAnalytics();
                }, 10000); // Update every 10 seconds
                
                // Show initial feedback (Task 6.3)
                setTimeout(() => {
                    this.showFeedback('🎉 App loaded successfully! Adaptive optimization is active.', 'success', 3000);
                }, 1000);
            }, 0);
        },

        // Apply 3G optimizations immediately (non-blocking)
        apply3GOptimizations() {
            console.log('Applying 3G-first optimizations...');
            
            // Start with medium (3G) assumptions
            this.currentLevel = 'medium';
            this.connectionSpeed = '3G (Detecting...)';
            this.optimizationLevel = '3G-Optimized';
            this.lastUpdated = 'Just loaded';
            this.connectionStatus = { color: 'bg-yellow-400', text: '3G Connection' };
            
            // Remove Tailwind CSS for 3G optimization
            this.removeTailwindCSS();
            
            // Apply medium optimizations immediately
            this.applyOptimizations('medium');
        },

        // Non-blocking connection detection
        detectConnectionSpeedNonBlocking() {
            // Method 1: Use Navigator Connection API (instant)
            if (navigator.connection) {
                const conn = navigator.connection;
                const level = this.classifyConnectionInstant(conn.effectiveType, conn.downlink);
                this.updateConnectionFromAPI(level, conn);
                return;
            }

            // Method 2: Start with 3G assumptions, test in background
            console.log('No connection API, using 3G defaults with background testing');
            
            // Run background speed test after page loads
            setTimeout(() => {
                this.performBackgroundSpeedTest();
            }, 2000); // Wait 2 seconds after page load
        },

        // Instant connection classification (non-blocking)
        classifyConnectionInstant(effectiveType, downlink) {
            if (effectiveType === '4g') return 'fast';
            if (effectiveType === '3g') return 'medium';
            if (effectiveType === '2g' || effectiveType === 'slow-2g') return 'slow';
            
            if (downlink && downlink > 1.5) return 'fast';
            if (downlink && downlink > 0.5) return 'medium';
            
            return 'medium'; // Default to 3G
        },

        // Update connection from API (instant)
        updateConnectionFromAPI(level, connection) {
            const speedData = this.analyzeConnectionAPI(connection);
            this.updateConnectionInfo(speedData.type, level, speedData);
        },

        // Background speed test (non-blocking)
        async performBackgroundSpeedTest() {
            if (this.speedTestRunning) return;
            this.speedTestRunning = true;
            
            console.log('Running background speed test...');
            
            try {
                // Use Web Worker if available for non-blocking test
                if (this.workerSupported && this.speedWorker) {
                    this.speedWorker.postMessage({
                        type: 'SPEED_TEST',
                        data: { 
                            testSizes: [512, 1024], // Smaller tests for 3G
                            timeout: 3000 
                        }
                    });
                } else {
                    // Fallback to main thread with small test
                    await this.performLightweightSpeedTest();
                }
            } catch (error) {
                console.log('Background speed test failed, keeping current settings');
            } finally {
                this.speedTestRunning = false;
            }
        },

        // Lightweight speed test for background
        async performLightweightSpeedTest() {
            const startTime = performance.now();
            const testData = '0'.repeat(512); // Small 512 byte test
            const testUrl = `data:text/plain;base64,${btoa(testData)}`;
            
            try {
                const response = await fetch(testUrl, { 
                    cache: 'no-cache',
                    signal: AbortSignal.timeout(3000) // 3 second timeout
                });
                
                if (response.ok) {
                    const duration = performance.now() - startTime;
                    const level = duration < 100 ? 'fast' : duration < 300 ? 'medium' : 'slow';
                    
                    // Only update if significantly different
                    if (level !== this.currentLevel) {
                        this.updateConnectionInfo('background-test', level, { duration });
                    }
                }
            } catch (error) {
                console.log('Lightweight speed test failed');
            }
        },

        // Initialize Web Worker for speed testing
        initializeSpeedWorker() {
            try {
                if (typeof Worker !== 'undefined') {
                    this.speedWorker = new Worker('./speed-worker.js');
                    this.workerSupported = true;
                    
                    this.speedWorker.onmessage = (e) => {
                        const { type, data } = e.data;
                        this.handleWorkerMessage(type, data);
                    };
                    
                    this.speedWorker.onerror = (error) => {
                        console.error('Speed worker error:', error);
                        this.workerSupported = false;
                    };
                    
                    console.log('Speed worker initialized successfully');
                } else {
                    console.log('Web Workers not supported, using main thread');
                    this.workerSupported = false;
                }
            } catch (error) {
                console.error('Failed to initialize speed worker:', error);
                this.workerSupported = false;
            }
        },

        // Handle messages from speed worker
        handleWorkerMessage(type, data) {
            switch (type) {
                case 'SPEED_TEST_RESULT':
                    this.processSpeedTestResult(data);
                    break;
                case 'SPEED_TEST_ERROR':
                    console.error('Speed test error from worker:', data.error);
                    this.setFallbackConnection();
                    break;
                case 'PING_TEST_RESULT':
                    this.processPingTestResult(data);
                    break;
                case 'PING_TEST_ERROR':
                    console.error('Ping test error from worker:', data.error);
                    break;
            }
        },

        // Smart micro image-based connection speed detection
        async detectConnectionSpeed() {
            try {
                // Method 1: Use Navigator Connection API if available (instant)
                if (navigator.connection) {
                    const connection = navigator.connection;
                    console.log('Using Navigator Connection API:', {
                        effectiveType: connection.effectiveType,
                        downlink: connection.downlink,
                        rtt: connection.rtt,
                        saveData: connection.saveData
                    });
                    
                    // Enhanced detection with more connection properties
                    const speedData = this.analyzeConnectionAPI(connection);
                    this.updateConnectionInfo(speedData.type, speedData.speed, speedData);
                    return;
                }

                // Method 2: Smart micro image-based speed test
                console.log('Navigator Connection API not available, using smart micro image speed test');
                await this.performSmartMicroImageSpeedTest();
            } catch (error) {
                console.error('Speed detection failed:', error);
                this.setFallbackConnection();
            }
        },

        // Smart micro image-based speed test with advanced mathematical precision
        async performSmartMicroImageSpeedTest() {
            console.log('Starting advanced smart micro image speed test...');
            
            try {
                // Define optimized micro images with precise mathematical properties
                const microImages = [
                    { 
                        name: '1x1', 
                        size: 67, 
                        data: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
                        complexity: 1.0,
                        compressionRatio: 0.95
                    },
                    { 
                        name: '2x2', 
                        size: 89, 
                        data: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
                        complexity: 1.33,
                        compressionRatio: 0.92
                    },
                    { 
                        name: '4x4', 
                        size: 133, 
                        data: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
                        complexity: 1.99,
                        compressionRatio: 0.88
                    },
                    { 
                        name: '8x8', 
                        size: 201, 
                        data: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
                        complexity: 3.0,
                        compressionRatio: 0.85
                    }
                ];
                
                const testResults = [];
                const startTime = performance.now();
                
                // Test each micro image with advanced mathematical precision
                for (const image of microImages) {
                    const result = await this.testMicroImageAdvanced(image);
                    if (result) {
                        testResults.push(result);
                        // For 3G optimization, stop after 2 successful tests
                        if (testResults.length >= 2) break;
                    }
                }
                
                const totalTestTime = performance.now() - startTime;
                
                if (testResults.length > 0) {
                    // Calculate advanced mathematical speed classification
                    const speedAnalysis = this.calculateAdvancedSmartSpeed(testResults, totalTestTime);
                    this.updateConnectionInfo(speedAnalysis.category, speedAnalysis.speed, {
                        method: 'advanced-smart-micro-image',
                        results: testResults,
                        analysis: speedAnalysis,
                        totalTestTime
                    });
                } else {
                    throw new Error('All micro image tests failed');
                }
            } catch (error) {
                console.warn('Advanced smart micro image speed test failed:', error);
                this.setFallbackConnection();
            }
        },

        // Test individual micro image with advanced precision timing
        async testMicroImageAdvanced(image) {
            const startTime = performance.now();
            const networkStartTime = performance.now();
            
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 1200); // Shorter timeout for 3G
                
                const response = await fetch(image.data, {
                    cache: 'no-cache',
                    signal: controller.signal,
                    headers: {
                        'Cache-Control': 'no-cache, no-store, must-revalidate',
                        'Pragma': 'no-cache',
                        'Expires': '0'
                    }
                });
                
                clearTimeout(timeoutId);
                
                if (response.ok) {
                    const endTime = performance.now();
                    const duration = endTime - startTime;
                    const networkDuration = endTime - networkStartTime;
                    
                    // Advanced mathematical calculations
                    const speedBps = (image.size * 8) / (duration / 1000); // bits per second
                    const speedMbps = speedBps / (1024 * 1024); // megabits per second
                    const latency = duration; // latency in milliseconds
                    const efficiency = image.size / duration; // bytes per millisecond
                    
                    // Calculate advanced metrics
                    const compressionEfficiency = image.compressionRatio || 0.9;
                    const complexityFactor = image.complexity || 1.0;
                    const adjustedSpeed = speedMbps * compressionEfficiency * complexityFactor;
                    
                    // Calculate network quality score
                    const networkQuality = this.calculateNetworkQuality(duration, image.size, latency);
                    
                    return {
                        name: image.name,
                        size: image.size,
                        duration,
                        networkDuration,
                        speedBps,
                        speedMbps,
                        adjustedSpeed,
                        latency,
                        efficiency,
                        compressionEfficiency,
                        complexityFactor,
                        networkQuality,
                        timestamp: Date.now()
                    };
                }
            } catch (error) {
                console.warn(`Advanced micro image test failed for ${image.name}:`, error);
                return null;
            }
        },

        // Calculate network quality score based on multiple factors
        calculateNetworkQuality(duration, size, latency) {
            // Base quality score (0-100)
            let quality = 100;
            
            // Penalize high latency
            if (latency > 1000) quality -= 40;
            else if (latency > 500) quality -= 20;
            else if (latency > 200) quality -= 10;
            
            // Penalize slow transfer rates
            const transferRate = size / (duration / 1000); // bytes per second
            if (transferRate < 1000) quality -= 30; // Very slow
            else if (transferRate < 5000) quality -= 15; // Slow
            else if (transferRate < 10000) quality -= 5; // Moderate
            
            // Reward consistent performance
            if (duration < 100) quality += 10; // Very fast
            else if (duration < 300) quality += 5; // Fast
            
            return Math.max(0, Math.min(100, quality));
        },

        // Calculate advanced smart speed classification using sophisticated mathematical analysis
        calculateAdvancedSmartSpeed(testResults, totalTestTime) {
            if (testResults.length === 0) {
                return { category: 'unknown', speed: 0, confidence: 0 };
            }
            
            // Advanced mathematical analysis with multiple factors
            let totalWeight = 0;
            let weightedSpeed = 0;
            let weightedAdjustedSpeed = 0;
            let totalLatency = 0;
            let totalEfficiency = 0;
            let totalNetworkQuality = 0;
            let totalComplexity = 0;
            
            testResults.forEach(result => {
                // Multi-factor weighting system
                const sizeWeight = result.size;
                const qualityWeight = result.networkQuality / 100;
                const complexityWeight = result.complexityFactor;
                const combinedWeight = sizeWeight * qualityWeight * complexityWeight;
                
                totalWeight += combinedWeight;
                weightedSpeed += result.speedMbps * combinedWeight;
                weightedAdjustedSpeed += result.adjustedSpeed * combinedWeight;
                totalLatency += result.latency;
                totalEfficiency += result.efficiency;
                totalNetworkQuality += result.networkQuality;
                totalComplexity += result.complexityFactor;
            });
            
            // Calculate advanced metrics
            const avgSpeedMbps = weightedSpeed / totalWeight;
            const avgAdjustedSpeed = weightedAdjustedSpeed / totalWeight;
            const avgLatency = totalLatency / testResults.length;
            const avgEfficiency = totalEfficiency / testResults.length;
            const avgNetworkQuality = totalNetworkQuality / testResults.length;
            const avgComplexity = totalComplexity / testResults.length;
            
            // Advanced mathematical classification with multiple thresholds
            let category = 'unknown';
            let confidence = 0;
            let speedScore = 0;
            
            // Multi-dimensional speed analysis
            const speedFactors = {
                rawSpeed: avgSpeedMbps,
                adjustedSpeed: avgAdjustedSpeed,
                efficiency: avgEfficiency,
                networkQuality: avgNetworkQuality,
                latency: avgLatency,
                complexity: avgComplexity
            };
            
            // Calculate composite speed score
            speedScore = (
                (avgSpeedMbps * 0.3) +
                (avgAdjustedSpeed * 0.25) +
                (avgEfficiency * 0.2) +
                (avgNetworkQuality / 100 * 0.15) +
                (Math.max(0, 1 - avgLatency / 1000) * 0.1)
            );
            
            // Advanced classification with mathematical precision
            if (speedScore >= 2.0 && avgLatency < 200) {
                category = 'fast';
                confidence = Math.min(100, (speedScore / 2.0) * 100);
            } else if (speedScore >= 1.0 && avgLatency < 500) {
                category = 'medium';
                confidence = Math.min(100, (speedScore / 1.0) * 100);
            } else if (speedScore >= 0.3 && avgLatency < 1000) {
                category = 'slow';
                confidence = Math.min(100, (speedScore / 0.3) * 100);
            } else {
                category = 'very-slow';
                confidence = Math.min(100, (speedScore / 0.1) * 100);
            }
            
            // Adjust confidence based on test consistency and total time
            const consistencyFactor = this.calculateConsistencyFactor(testResults);
            const timeEfficiencyFactor = Math.max(0.5, 1 - (totalTestTime / 5000)); // Penalize slow tests
            
            confidence = confidence * consistencyFactor * timeEfficiencyFactor;
            
            console.log(`Advanced Speed Analysis: ${avgSpeedMbps.toFixed(3)} Mbps raw, ${avgAdjustedSpeed.toFixed(3)} Mbps adjusted, ${avgLatency.toFixed(0)}ms latency, ${avgNetworkQuality.toFixed(1)}% quality, ${confidence.toFixed(1)}% confidence - ${category}`);
            
            return {
                category,
                speed: avgSpeedMbps,
                adjustedSpeed: avgAdjustedSpeed,
                speedScore,
                latency: avgLatency,
                efficiency: avgEfficiency,
                networkQuality: avgNetworkQuality,
                complexity: avgComplexity,
                confidence,
                testCount: testResults.length,
                totalTestTime,
                speedFactors,
                consistencyFactor,
                timeEfficiencyFactor
            };
        },

        // Calculate consistency factor for test results
        calculateConsistencyFactor(testResults) {
            if (testResults.length < 2) return 1.0;
            
            const speeds = testResults.map(r => r.speedMbps);
            const avgSpeed = speeds.reduce((sum, speed) => sum + speed, 0) / speeds.length;
            
            // Calculate coefficient of variation (lower is more consistent)
            const variance = speeds.reduce((sum, speed) => sum + Math.pow(speed - avgSpeed, 2), 0) / speeds.length;
            const standardDeviation = Math.sqrt(variance);
            const coefficientOfVariation = standardDeviation / avgSpeed;
            
            // Convert to consistency factor (0-1, higher is more consistent)
            return Math.max(0.3, 1 - coefficientOfVariation);
        },

        // Analyze Navigator Connection API data
        analyzeConnectionAPI(connection) {
            const { effectiveType, downlink, rtt, saveData } = connection;
            
            // Determine speed based on multiple factors
            let speed = 'unknown';
            let type = effectiveType || 'unknown';
            
            // Use downlink speed if available
            if (downlink && downlink > 0) {
                if (downlink >= 1.5) {
                    speed = 'fast';
                } else if (downlink >= 0.5) {
                    speed = 'medium';
                } else {
                    speed = 'slow';
                }
            } else {
                // Fallback to effectiveType
                switch (effectiveType) {
                    case '4g':
                        speed = 'fast';
                        break;
                    case '3g':
                        speed = 'medium';
                        break;
                    case '2g':
                    case 'slow-2g':
                        speed = 'slow';
                        break;
                    default:
                        speed = 'unknown';
                }
            }
            
            // Adjust for save data mode
            if (saveData) {
                speed = speed === 'fast' ? 'medium' : 'slow';
            }
            
            // Adjust for high RTT (latency)
            if (rtt && rtt > 200) {
                speed = speed === 'fast' ? 'medium' : 'slow';
            }
            
            return {
                type,
                speed,
                downlink,
                rtt,
                saveData,
                effectiveType
            };
        },

        // Perform custom speed test
        async performSpeedTest() {
            console.log('Starting custom speed test...');
            
            try {
                // Test with multiple file sizes for better accuracy
                const testSizes = [1024, 5120, 10240]; // 1KB, 5KB, 10KB
                const results = [];
                
                for (const size of testSizes) {
                    const result = await this.performSingleSpeedTest(size);
                    if (result) {
                        results.push(result);
                    }
                }
                
                if (results.length > 0) {
                    const avgSpeed = this.calculateAverageSpeed(results);
                    this.updateConnectionInfo('custom', avgSpeed, { results });
                } else {
                    throw new Error('All speed tests failed');
                }
            } catch (error) {
                console.error('Speed test error:', error);
                this.setFallbackConnection();
            }
        },

        // Perform single speed test with specific file size
        async performSingleSpeedTest(size) {
            const startTime = performance.now();
            const testData = '0'.repeat(size);
            const testUrl = `data:text/plain;base64,${btoa(testData)}`;
            
            try {
                const response = await fetch(testUrl, {
                    method: 'GET',
                    cache: 'no-cache',
                    headers: {
                        'Cache-Control': 'no-cache, no-store, must-revalidate',
                        'Pragma': 'no-cache',
                        'Expires': '0'
                    }
                });
                
                if (response.ok) {
                    const endTime = performance.now();
                    const duration = endTime - startTime;
                    const speed = (size * 8) / (duration / 1000); // bits per second
                    
                    return {
                        size,
                        duration,
                        speed,
                        mbps: speed / (1024 * 1024)
                    };
                }
            } catch (error) {
                console.warn(`Speed test failed for size ${size}:`, error);
                return null;
            }
        },

        // Calculate average speed from multiple test results
        calculateAverageSpeed(results) {
            const validResults = results.filter(r => r && r.speed > 0);
            if (validResults.length === 0) return 'unknown';
            
            const avgMbps = validResults.reduce((sum, r) => sum + r.mbps, 0) / validResults.length;
            
            if (avgMbps >= 1.5) return 'fast';
            if (avgMbps >= 0.5) return 'medium';
            return 'slow';
        },

        // Process speed test result from worker
        processSpeedTestResult(data) {
            console.log('Speed test result from worker:', data);
            const { speedCategory, avgMbps, results } = data;
            
            this.updateConnectionInfo('worker', speedCategory, {
                avgMbps,
                results,
                method: 'worker'
            });
        },

        // Process ping test result from worker
        processPingTestResult(data) {
            console.log('Ping test result from worker:', data);
            // Store latency data for future use
            this.connectionLatency = data.avgLatency;
        },

        // Enhanced speed classification
        classifySpeed(mbps) {
            if (typeof mbps !== 'number' || isNaN(mbps)) {
                return 'unknown';
            }
            
            for (const [category, config] of Object.entries(this.speedClassification)) {
                if (mbps >= config.threshold.min && mbps < config.threshold.max) {
                    return category;
                }
            }
            
            return 'unknown';
        },

        // Calculate speed based on test duration
        calculateSpeed(duration) {
            // Simple calculation: faster duration = faster connection
            if (duration < 100) return 'fast';
            if (duration < 500) return 'medium';
            return 'slow';
        },

        // Update connection information
        updateConnectionInfo(type, speed) {
            let optimizationLevel = 'slow';
            
            if (type === '4g' || speed === 'fast' || (typeof speed === 'number' && speed > 1.5)) {
                optimizationLevel = 'fast';
            } else if (type === '3g' || speed === 'medium' || (typeof speed === 'number' && speed > 0.5)) {
                optimizationLevel = 'medium';
            }

            this.connectionSpeed = this.formatSpeed(type, speed);
            this.optimizationLevel = this.optimizationLevels[optimizationLevel].name;
            this.lastUpdated = new Date().toLocaleTimeString();
            
            this.updateConnectionStatus(optimizationLevel);
            this.applyOptimizations(optimizationLevel);
            
            // Emit connection change event for grid components
            this.emitConnectionChange(optimizationLevel);
        },

        // Emit connection change event
        emitConnectionChange(level) {
            const event = new CustomEvent('connectionChanged', {
                detail: { level: level }
            });
            window.dispatchEvent(event);
        },

        // Format speed display
        formatSpeed(type, speed) {
            if (typeof speed === 'number') {
                return `${speed.toFixed(1)} Mbps`;
            }
            return `${type} (${speed})`;
        },

        // Update connection status indicator
        updateConnectionStatus(level) {
            const statusMap = {
                slow: { color: 'bg-red-400', text: 'Slow Connection' },
                medium: { color: 'bg-yellow-400', text: 'Medium Connection' },
                fast: { color: 'bg-green-400', text: 'Fast Connection' }
            };
            
            this.connectionStatus = statusMap[level] || { color: 'bg-gray-400', text: 'Unknown' };
        },

        // Apply optimizations based on connection speed
        applyOptimizations(level) {
            const config = this.speedClassification[level] || this.optimizationLevels[level];
            
            // Update document class for CSS optimizations
            document.body.className = document.body.className.replace(/optimization-\w+/g, '');
            document.body.classList.add(`optimization-${level}`);
            
            // Apply CSS based on connection speed
            this.applyCSSForConnection(level);
            
            // Apply lightweight mode if enabled or on slow connections
            if (this.lightweightMode || level === 'slow') {
                this.applyLightweightOptimizations(level);
            } else {
                // Apply comprehensive optimizations
                this.optimizeImages(config.maxImageQuality);
                this.toggleAnimations(config.enableAnimations);
                this.toggleEffects(config.enableEffects);
                this.optimizeLazyLoading(config.lazyLoadThreshold);
                this.optimizePreloading(config.preloadResources);
                this.optimizeCompression(config.compressionLevel);
                this.optimizeLayout(level);
                this.optimizeFonts(level);
                this.optimizeThirdParty(level);
                this.loadFeaturesConditionally(level);
                this.applyProgressiveEnhancement(level);
                this.optimizeResponsiveLayout(level);
            }
            
            console.log(`Applied ${level} optimizations:`, config);
        },

        // Apply CSS based on connection speed
        applyCSSForConnection(level) {
            if (level === 'fast') {
                // Load Tailwind CSS for fast connections
                this.loadTailwindCSS();
                console.log('Fast connection detected - loading Tailwind CSS');
            } else {
                // Remove Tailwind CSS for 3G/slow connections
                this.removeTailwindCSS();
                console.log(`${level} connection detected - using critical CSS only`);
            }
        },

        // Apply lightweight optimizations for 3G/slow connections
        applyLightweightOptimizations(level) {
            console.log('Applying lightweight optimizations for 3G connection...');
            
            // Remove external CSS dependencies
            this.removeExternalCSS();
            
            // Apply minimal inline styles
            this.applyMinimalStyles();
            
            // Disable heavy features
            this.disableHeavyFeatures();
            
            // Optimize for minimal bandwidth
            this.optimizeForMinimalBandwidth();
        },

        // Remove external CSS dependencies
        removeExternalCSS() {
            this.removeTailwindCSS();
            
            // Remove other external stylesheets
            const externalStyles = document.querySelectorAll('link[rel="stylesheet"]:not([href^="data:"])');
            externalStyles.forEach(link => {
                if (!link.href.includes('styles.css')) {
                    link.remove();
                }
            });
        },

        // Remove Tailwind CSS for 3G optimization
        removeTailwindCSS() {
            const tailwindLink = document.querySelector('link[href*="output.css"]');
            if (tailwindLink) {
                tailwindLink.remove();
                console.log('Tailwind CSS removed for 3G optimization');
            }
        },

        // Load Tailwind CSS for fast connections
        loadTailwindCSS() {
            // Check if already loaded
            if (document.querySelector('link[href*="output.css"]')) {
                return;
            }
            
            console.log('Loading Tailwind CSS for fast connection...');
            
            // Create Tailwind CSS link
            const tailwindLink = document.createElement('link');
            tailwindLink.rel = 'stylesheet';
            tailwindLink.href = 'dist/output.css';
            tailwindLink.id = 'tailwind-css';
            tailwindLink.onload = () => {
                console.log('Tailwind CSS loaded successfully');
                this.addBeautifulStyling();
            };
            tailwindLink.onerror = () => {
                console.log('Tailwind CSS failed to load, keeping critical CSS');
            };
            
            document.head.appendChild(tailwindLink);
        },

        // Add beautiful styling for fast connections
        addBeautifulStyling() {
            // Remove existing beautiful styling
            const existing = document.getElementById('beautiful-styling');
            if (existing) existing.remove();
            
            const style = document.createElement('style');
            style.id = 'beautiful-styling';
            style.textContent = `
                /* Beautiful styling for fast connections */
                .optimization-fast .optimization-card {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    transition: all 0.3s ease;
                }
                .optimization-fast .optimization-card:hover {
                    transform: translateY(-5px) scale(1.02);
                    box-shadow: 0 15px 35px rgba(0,0,0,0.2);
                }
                .optimization-fast .btn {
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }
                .optimization-fast .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
                }
                .optimization-fast .connection-indicator {
                    animation: pulse 2s infinite;
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.5; }
                }
            `;
            document.head.appendChild(style);
        },

        // Apply minimal inline styles
        applyMinimalStyles() {
            const styleId = 'lightweight-styles';
            let style = document.getElementById(styleId);
            
            if (!style) {
                style = document.createElement('style');
                style.id = styleId;
                document.head.appendChild(style);
            }
            
            style.textContent = `
                /* Minimal lightweight styles */
                .lightweight-mode * { 
                    transition: none !important; 
                    animation: none !important; 
                }
                .lightweight-mode .card:hover { 
                    transform: none !important; 
                }
                .lightweight-mode img { 
                    opacity: 0.8; 
                    filter: blur(0.5px); 
                }
                .lightweight-mode .btn { 
                    padding: 0.4rem 0.8rem; 
                    font-size: 0.8rem; 
                }
                .lightweight-mode .text-sm { 
                    font-size: 0.75rem; 
                }
            `;
            
            document.body.classList.add('lightweight-mode');
        },

        // Disable heavy features that are not suitable for 3G connections
        disableHeavyFeatures() {
            console.log('Disabling heavy features for 3G optimization...');
            
            // Heavy features are already disabled by not loading them in the first place
            console.log('Heavy features already disabled for 3G optimization');
            
            // Disable heavy analytics scripts
            const analyticsScripts = document.querySelectorAll('script[src*="googletagmanager"], script[src*="facebook"], script[src*="twitter"]');
            analyticsScripts.forEach(script => {
                script.remove();
                console.log('Removed analytics script:', script.src);
            });
            
            // Remove external font loading
            const fontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"], link[href*="fonts.gstatic.com"]');
            fontLinks.forEach(link => {
                link.remove();
                console.log('Removed external font:', link.href);
            });
        },

        // Optimize for minimal bandwidth
        optimizeForMinimalBandwidth() {
            // Reduce image quality
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                img.style.opacity = '0.7';
                img.style.filter = 'blur(0.5px)';
            });
            
            // Simplify text content
            const textElements = document.querySelectorAll('p, span, div');
            textElements.forEach(el => {
                if (el.textContent.length > 100) {
                    el.textContent = el.textContent.substring(0, 100) + '...';
                }
            });
        },

        // Toggle lightweight mode
        toggleLightweightMode() {
            this.lightweightMode = !this.lightweightMode;
            
            if (this.lightweightMode) {
                this.applyLightweightOptimizations(this.currentLevel || 'slow');
            } else {
                // Remove lightweight styles
                const lightweightStyle = document.getElementById('lightweight-styles');
                if (lightweightStyle) lightweightStyle.remove();
                
                document.body.classList.remove('lightweight-mode');
                
                // Reapply normal optimizations
                this.applyOptimizations(this.currentLevel || 'medium');
            }
            
            console.log(`Lightweight mode: ${this.lightweightMode ? 'enabled' : 'disabled'}`);
        },

        // Optimize lazy loading based on connection speed
        optimizeLazyLoading(threshold) {
            const images = document.querySelectorAll('img[data-src]');
            images.forEach(img => {
                if (threshold > 0.3) {
                    // Fast connection - load images earlier
                    img.setAttribute('loading', 'eager');
                } else {
                    // Slow connection - load images only when needed
                    img.setAttribute('loading', 'lazy');
                }
            });
        },

        // Optimize resource preloading
        optimizePreloading(enable) {
            const preloadLinks = document.querySelectorAll('link[rel="preload"]');
            preloadLinks.forEach(link => {
                if (!enable) {
                    link.remove();
                }
            });
        },

        // Optimize compression settings
        optimizeCompression(level) {
            // This would typically be handled by the server
            // For client-side, we can adjust image quality
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                switch (level) {
                    case 'high':
                        img.style.imageRendering = 'pixelated';
                        break;
                    case 'medium':
                        img.style.imageRendering = 'auto';
                        break;
                    case 'low':
                        img.style.imageRendering = 'high-quality';
                        break;
                }
            });
        },

        // Optimize layout for different connection speeds
        optimizeLayout(level) {
            const mainContent = document.querySelector('main');
            if (!mainContent) return;

            switch (level) {
                case 'slow':
                    // Simplify layout for slow connections
                    mainContent.classList.add('layout-simple');
                    mainContent.classList.remove('layout-complex', 'layout-enhanced');
                    break;
                case 'medium':
                    // Standard layout
                    mainContent.classList.add('layout-standard');
                    mainContent.classList.remove('layout-simple', 'layout-enhanced');
                    break;
                case 'fast':
                    // Enhanced layout with more features
                    mainContent.classList.add('layout-enhanced');
                    mainContent.classList.remove('layout-simple', 'layout-standard');
                    break;
            }
        },

        // Optimize fonts based on connection speed
        optimizeFonts(level) {
            const style = document.createElement('style');
            style.id = 'font-optimization';
            
            // Remove existing font optimization
            const existing = document.getElementById('font-optimization');
            if (existing) existing.remove();

            switch (level) {
                case 'slow':
                    // Use system fonts only
                    style.textContent = `
                        * { font-family: system-ui, -apple-system, sans-serif !important; }
                        .font-custom { font-family: system-ui, -apple-system, sans-serif !important; }
                    `;
                    break;
                case 'medium':
                    // Use limited custom fonts
                    style.textContent = `
                        .font-custom { font-family: 'Inter', system-ui, sans-serif; }
                    `;
                    break;
                case 'fast':
                    // Use full custom fonts
                    style.textContent = `
                        .font-custom { font-family: 'Inter', 'Roboto', system-ui, sans-serif; }
                    `;
                    break;
            }
            
            document.head.appendChild(style);
        },

        // Optimize third-party resources
        optimizeThirdParty(level) {
            const thirdPartyScripts = document.querySelectorAll('script[src*="google"], script[src*="facebook"], script[src*="twitter"]');
            
            switch (level) {
                case 'slow':
                    // Defer all third-party scripts
                    thirdPartyScripts.forEach(script => {
                        script.setAttribute('defer', '');
                        script.setAttribute('data-defer', 'true');
                    });
                    break;
                case 'medium':
                    // Load essential third-party scripts only
                    thirdPartyScripts.forEach(script => {
                        if (script.getAttribute('data-essential') === 'true') {
                            script.removeAttribute('defer');
                        } else {
                            script.setAttribute('defer', '');
                        }
                    });
                    break;
                case 'fast':
                    // Load all third-party scripts normally
                    thirdPartyScripts.forEach(script => {
                        script.removeAttribute('defer');
                    });
                    break;
            }
        },

        // Optimize images based on connection speed
        optimizeImages(quality) {
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                // Store original quality if not already stored
                if (!img.dataset.originalQuality) {
                    img.dataset.originalQuality = '1.0';
                }
                
                // Apply quality-based optimizations
                this.applyImageQuality(img, quality);
                
                // Handle responsive images
                this.optimizeResponsiveImages(img, quality);
                
                // Apply compression effects
                this.applyImageCompression(img, quality);
            });
        },

        // Apply image quality settings
        applyImageQuality(img, quality) {
            // Adjust opacity for visual quality reduction
            img.style.opacity = Math.max(0.3, quality);
            
            // Adjust filter for quality simulation
            if (quality < 0.7) {
                img.style.filter = `blur(${(1 - quality) * 2}px) contrast(${quality + 0.3})`;
            } else {
                img.style.filter = 'none';
            }
            
            // Add quality class for CSS targeting
            img.className = img.className.replace(/quality-\w+/g, '');
            img.classList.add(`quality-${this.getQualityLevel(quality)}`);
        },

        // Get quality level name
        getQualityLevel(quality) {
            if (quality >= 0.8) return 'high';
            if (quality >= 0.5) return 'medium';
            return 'low';
        },

        // Optimize responsive images
        optimizeResponsiveImages(img, quality) {
            // Handle srcset for responsive images
            if (img.srcset) {
                const srcset = img.srcset;
                const sources = srcset.split(',').map(src => src.trim());
                
                // Filter sources based on quality
                const filteredSources = sources.filter(src => {
                    const descriptor = src.split(' ')[1];
                    if (!descriptor) return true;
                    
                    const width = parseInt(descriptor);
                    if (quality < 0.5 && width > 800) return false;
                    if (quality < 0.8 && width > 1200) return false;
                    
                    return true;
                });
                
                img.srcset = filteredSources.join(', ');
            }
        },

        // Apply image compression effects
        applyImageCompression(img, quality) {
            // Simulate compression artifacts for low quality
            if (quality < 0.6) {
                img.style.imageRendering = 'pixelated';
                img.style.imageRendering = 'crisp-edges';
            } else {
                img.style.imageRendering = 'auto';
            }
        },

        // Toggle animations based on connection speed
        toggleAnimations(enabled) {
            if (enabled) {
                document.body.classList.remove('no-animations');
            } else {
                document.body.classList.add('no-animations');
            }
        },

        // Toggle effects based on connection speed
        toggleEffects(enabled) {
            if (enabled) {
                document.body.classList.remove('no-effects');
            } else {
                document.body.classList.add('no-effects');
            }
        },

        // Conditional feature loading system
        loadFeaturesConditionally(level) {
            const features = this.getFeatureConfig(level);
            
            // Load essential features immediately
            this.loadEssentialFeatures();
            
            // Load conditional features based on connection speed
            if (features.enableAdvancedFeatures) {
                this.loadAdvancedFeatures();
            }
            
            if (features.enableAnalytics) {
                this.loadAnalytics();
            }
            
            if (features.enableSocialFeatures) {
                this.loadSocialFeatures();
            }
            
            if (features.enableVideoFeatures) {
                this.loadVideoFeatures();
            }
        },

        // Get feature configuration based on connection speed (3G optimized)
        getFeatureConfig(level) {
            const configs = {
                slow: {
                    enableAdvancedFeatures: false,
                    enableAnalytics: false,
                    enableSocialFeatures: false,
                    enableVideoFeatures: false,
                    enableRealTimeFeatures: false
                },
                medium: {
                    enableAdvancedFeatures: false, // Disabled for 3G optimization
                    enableAnalytics: false, // Disabled for 3G optimization
                    enableSocialFeatures: false, // Disabled for 3G optimization
                    enableVideoFeatures: false, // Disabled for 3G optimization
                    enableRealTimeFeatures: false // Disabled for 3G optimization
                },
                fast: {
                    enableAdvancedFeatures: false, // Disabled for 3G optimization
                    enableAnalytics: false, // Disabled for 3G optimization
                    enableSocialFeatures: false, // Disabled for 3G optimization
                    enableVideoFeatures: false, // Disabled for 3G optimization
                    enableRealTimeFeatures: false // Disabled for 3G optimization
                }
            };
            
            return configs[level] || configs.medium;
        },

        // Load essential features
        loadEssentialFeatures() {
            console.log('Loading essential features...');
            // Essential features are already loaded with the main app
        },

        // Load advanced features
        loadAdvancedFeatures() {
            console.log('Loading advanced features...');
            
            // Load advanced UI components
            this.loadAdvancedUI();
            
            // Load performance monitoring
            this.loadPerformanceMonitoring();
            
            // Load advanced animations
            this.loadAdvancedAnimations();
        },

        // Load analytics
        loadAnalytics() {
            console.log('Loading analytics...');
            
            // Create analytics script
            const script = document.createElement('script');
            script.src = 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID';
            script.async = true;
            script.setAttribute('data-essential', 'false');
            document.head.appendChild(script);
        },

        // Social features removed for 3G optimization
        loadSocialFeatures() {
            console.log('Social features disabled for 3G optimization');
            // Social features completely removed to optimize for 3G connections
        },

        // Video features removed for 3G optimization
        loadVideoFeatures() {
            console.log('Video features disabled for 3G optimization');
            // Video features completely removed to optimize for 3G connections
        },

        // Load advanced UI components
        loadAdvancedUI() {
            // Advanced UI components removed for 3G optimization
            console.log('Advanced UI components skipped for 3G optimization');
        },

        // Load performance monitoring
        loadPerformanceMonitoring() {
            // Add performance monitoring
            if ('performance' in window) {
                const observer = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        console.log('Performance entry:', entry);
                    }
                });
                observer.observe({ entryTypes: ['measure', 'navigation'] });
            }
        },

        // Load advanced animations
        loadAdvancedAnimations() {
            // Add advanced animation classes
            document.body.classList.add('advanced-animations');
        },

        // Social sharing completely removed for 3G optimization
        loadSocialSharing() {
            console.log('Social sharing features completely disabled for 3G optimization');
        },

        // Social login completely removed for 3G optimization
        loadSocialLogin() {
            console.log('Social login features completely disabled for 3G optimization');
        },

        // Video player completely removed for 3G optimization
        loadVideoPlayer() {
            console.log('Video player features completely disabled for 3G optimization');
        },

        // Video streaming completely removed for 3G optimization
        loadVideoStreaming() {
            console.log('Video streaming features completely disabled for 3G optimization');
        },

        // Apply progressive enhancement for slow connections (3.5)
        applyProgressiveEnhancement(level) {
            switch (level) {
                case 'slow':
                    // Remove non-essential elements
                    this.removeNonEssentialElements();
                    // Simplify interactions
                    this.simplifyInteractions();
                    break;
                case 'medium':
                    // Keep essential elements, remove some enhancements
                    this.keepEssentialElements();
                    break;
                case 'fast':
                    // Enable all enhancements
                    this.enableAllEnhancements();
                    break;
            }
        },

        // Remove non-essential elements for slow connections
        removeNonEssentialElements() {
            const nonEssential = document.querySelectorAll('.non-essential, .enhancement, .optional');
            nonEssential.forEach(element => {
                element.style.display = 'none';
            });
        },

        // Simplify interactions for slow connections
        simplifyInteractions() {
            // Remove hover effects
            document.body.classList.add('simplified-interactions');
            
            // Disable complex form validations
            const forms = document.querySelectorAll('form');
            forms.forEach(form => {
                form.setAttribute('data-simple-validation', 'true');
            });
        },

        // Keep essential elements only
        keepEssentialElements() {
            const essential = document.querySelectorAll('.essential, .core');
            essential.forEach(element => {
                element.style.display = 'block';
            });
        },

        // Enable all enhancements
        enableAllEnhancements() {
            document.body.classList.remove('simplified-interactions');
            document.body.classList.add('enhanced-interactions');
        },

        // Optimize responsive layout for different speeds (3.6)
        optimizeResponsiveLayout(level) {
            const viewport = document.querySelector('meta[name="viewport"]');
            if (!viewport) return;

            switch (level) {
                case 'slow':
                    // Optimize for mobile-first, minimal layout
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
                    document.body.classList.add('mobile-optimized');
                    break;
                case 'medium':
                    // Standard responsive behavior
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0');
                    document.body.classList.remove('mobile-optimized', 'desktop-optimized');
                    break;
                case 'fast':
                    // Enhanced responsive behavior with more features
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=5.0');
                    document.body.classList.add('desktop-optimized');
                    break;
            }
        },

        // Set fallback connection when detection fails
        setFallbackConnection() {
            this.connectionSpeed = 'Unknown';
            this.optimizationLevel = 'Medium';
            this.lastUpdated = new Date().toLocaleTimeString();
            this.connectionStatus = { color: 'bg-gray-400', text: 'Unknown Connection' };
            this.applyOptimizations('medium');
        },

        // Setup continuous speed monitoring
        setupSpeedMonitoring() {
            // Monitor for connection changes
            if (navigator.connection) {
                navigator.connection.addEventListener('change', () => {
                    console.log('Connection change detected');
                    this.detectConnectionSpeed();
                });
            }

            // Monitor for online/offline events
            window.addEventListener('online', () => {
                console.log('Connection restored');
                this.detectConnectionSpeed();
            });

            window.addEventListener('offline', () => {
                console.log('Connection lost');
                this.setOfflineConnection();
            });

            // Monitor for visibility changes (tab focus)
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden) {
                    console.log('Tab became visible, checking connection');
                    this.detectConnectionSpeed();
                }
            });

            // Periodic speed check (every 30 seconds)
            this.speedCheckInterval = setInterval(() => {
                this.detectConnectionSpeed();
            }, 30000);

            // Periodic ping test (every 60 seconds)
            this.pingTestInterval = setInterval(() => {
                this.performPingTest();
            }, 60000);
        },

        // Perform ping test for latency monitoring
        performPingTest() {
            if (this.workerSupported && this.speedWorker) {
                this.speedWorker.postMessage({
                    type: 'PING_TEST',
                    data: { timeout: 3000 }
                });
            }
        },

        // Set offline connection state
        setOfflineConnection() {
            this.connectionSpeed = 'Offline';
            this.optimizationLevel = 'Offline';
            this.lastUpdated = new Date().toLocaleTimeString();
            this.connectionStatus = { color: 'bg-red-500', text: 'Offline' };
            this.applyOptimizations('slow'); // Use slowest settings when offline
        },

        // Update display elements
        updateDisplay() {
            // Alpine.js will automatically re-render when reactive properties change
            console.log('Display updated:', {
                connectionSpeed: this.connectionSpeed,
                optimizationLevel: this.optimizationLevel,
                lastUpdated: this.lastUpdated,
                connectionStatus: this.connectionStatus
            });
        },

        // Alpine.js reactive getters
        get connectionStatusClass() {
            return this.connectionStatus.color;
        },

        get isSlowConnection() {
            return this.optimizationLevel === 'Slow';
        },

        get isMediumConnection() {
            return this.optimizationLevel === 'Medium';
        },

        get isFastConnection() {
            return this.optimizationLevel === 'Fast';
        },

        // Simulate connection speed for testing
        simulateConnection(speed) {
            console.log(`Simulating ${speed} connection...`);
            
            // Store old speed for feedback
            const oldSpeed = this.currentLevel;
            
            // Update connection info based on simulation
            this.currentLevel = speed;
            this.connectionSpeed = speed === 'slow' ? '2G (Simulated)' : 
                                 speed === 'medium' ? '3G (Simulated)' : '4G (Simulated)';
            this.optimizationLevel = speed === 'slow' ? 'Slow' : 
                                   speed === 'medium' ? 'Medium' : 'Fast';
            this.lastUpdated = new Date().toLocaleTimeString();
            
            // Show connection change feedback (Task 6.3)
            if (oldSpeed && oldSpeed !== speed) {
                this.showConnectionChangeFeedback(oldSpeed, speed);
            }
            
            // Update connection status
            this.updateConnectionStatus(speed);
            
            // Apply optimizations
            this.applyOptimizations(speed);
            
            // Implement code splitting based on connection speed (Task 4.1)
            this.loadCodeForConnectionSpeed(speed);
            
            // Reset and reinitialize lazy loading for new connection speed (Task 4.2)
            this.resetLazyLoading();
            
            // Reset and reinitialize caching strategy for new connection speed (Task 4.3)
            this.resetCachingStrategy();
            
            // Reset and reinitialize bundle optimization for new connection speed (Task 4.4)
            this.resetBundleOptimization();
            
            // Reset and reinitialize resource hints for new connection speed (Task 4.5)
            this.resetResourceHints();
            
            // Reset and reinitialize service worker for new connection speed (Task 4.6)
            this.resetServiceWorker();
            
            // Reset and restart loading sequence for new connection speed (Task 6.2) - DISABLED to prevent modal
            this.resetLoadingStates();
            // this.startLoadingSequence();
            
            // Auto-adjust progressive disclosure for new connection speed (Task 6.6)
            this.autoAdjustProgressiveDisclosure();
            
            console.log(`Connection simulated as ${speed}`);
        },

        // Run speed test
        async runSpeedTest() {
            console.log('Running speed test...');
            
            // Show loading state
            this.connectionSpeed = 'Testing...';
            this.optimizationLevel = 'Testing...';
            this.connectionStatus = { color: 'bg-blue-400', text: 'Testing Connection' };
            
            try {
                // Run the actual speed detection
                await this.detectConnectionSpeed();
            } catch (error) {
                console.error('Speed test failed:', error);
                this.setFallbackConnection();
            }
        },

        // Code splitting based on connection speed (Task 4.1)
        async loadCodeForConnectionSpeed(speed) {
            try {
                // Remove existing dynamic modules
                this.unloadDynamicModules();
                
                switch(speed) {
                    case 'slow':
                        // Load only essential modules for slow connections
                        await this.loadEssentialModules();
                        break;
                    case 'medium':
                        // Load essential + core modules for medium connections
                        await this.loadEssentialModules();
                        await this.loadCoreModules();
                        break;
                    case 'fast':
                        // Load all modules for fast connections
                        await this.loadEssentialModules();
                        await this.loadCoreModules();
                        await this.loadEnhancedModules();
                        break;
                }
                
                console.log(`Code splitting completed for ${speed} connection`);
            } catch (error) {
                console.error('Error in code splitting:', error);
                // Fallback to essential modules only
                await this.loadEssentialModules();
            }
        },

        // Load essential modules (always loaded)
        async loadEssentialModules() {
            if (!this.loadedModules.essential) {
                // Essential modules are already loaded in the main bundle
                this.loadedModules.essential = true;
                console.log('Essential modules loaded');
            }
        },

        // Load core modules (medium+ connections)
        async loadCoreModules() {
            if (!this.loadedModules.core) {
                try {
                    // Simulate loading core modules
                    await this.simulateModuleLoad('core', 200);
                    this.loadedModules.core = true;
                    this.enableCoreFeatures();
                    console.log('Core modules loaded');
                } catch (error) {
                    console.error('Failed to load core modules:', error);
                }
            }
        },

        // Load enhanced modules (fast connections only)
        async loadEnhancedModules() {
            if (!this.loadedModules.enhanced) {
                try {
                    // Simulate loading enhanced modules
                    await this.simulateModuleLoad('enhanced', 500);
                    this.loadedModules.enhanced = true;
                    this.enableEnhancedFeatures();
                    console.log('Enhanced modules loaded');
                } catch (error) {
                    console.error('Failed to load enhanced modules:', error);
                }
            }
        },

        // Simulate module loading with delay
        simulateModuleLoad(moduleType, delay) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    console.log(`${moduleType} module loaded after ${delay}ms`);
                    resolve();
                }, delay);
            });
        },

        // Enable core features
        enableCoreFeatures() {
            // Enable additional functionality for medium+ connections
            this.coreFeaturesEnabled = true;
            
            // Add core feature indicators to UI
            this.addFeatureIndicator('core', 'Core features enabled');
        },

        // Enable enhanced features
        enableEnhancedFeatures() {
            // Enable advanced functionality for fast connections
            this.enhancedFeaturesEnabled = true;
            
            // Add enhanced feature indicators to UI
            this.addFeatureIndicator('enhanced', 'Enhanced features enabled');
        },

        // Add feature indicator to UI
        addFeatureIndicator(type, message) {
            const indicator = document.createElement('div');
            indicator.className = `feature-indicator feature-${type}`;
            indicator.textContent = message;
            indicator.style.cssText = `
                position: fixed;
                top: 80px;
                right: 20px;
                background: ${type === 'core' ? '#3b82f6' : '#10b981'};
                color: white;
                padding: 8px 16px;
                border-radius: 8px;
                font-size: 12px;
                z-index: 1000;
                animation: slideIn 0.3s ease-out;
            `;
            
            document.body.appendChild(indicator);
            
            // Remove after 3 seconds
            setTimeout(() => {
                indicator.remove();
            }, 3000);
        },

        // Unload dynamic modules
        unloadDynamicModules() {
            // Reset feature flags
            this.coreFeaturesEnabled = false;
            this.enhancedFeaturesEnabled = false;
            
            // Remove feature indicators
            document.querySelectorAll('.feature-indicator').forEach(el => el.remove());
            
            console.log('Dynamic modules unloaded');
        },

        // Lazy loading for non-critical components (Task 4.2)
        initLazyLoading() {
            // Set lazy load threshold based on connection speed
            this.setLazyLoadThreshold();
            
            // Initialize Intersection Observer for lazy loading
            this.initIntersectionObserver();
            
            // Mark components for lazy loading
            this.markComponentsForLazyLoading();
            
            console.log('Lazy loading initialized');
        },

        // Set lazy load threshold based on connection speed
        setLazyLoadThreshold() {
            if (this.isSlowConnection) {
                this.lazyLoadThreshold = 0.05; // Load earlier on slow connections
            } else if (this.isMediumConnection) {
                this.lazyLoadThreshold = 0.1; // Standard threshold
            } else {
                this.lazyLoadThreshold = 0.2; // Load later on fast connections
            }
        },

        // Initialize Intersection Observer
        initIntersectionObserver() {
            if ('IntersectionObserver' in window) {
                this.intersectionObserver = new IntersectionObserver(
                    (entries) => this.handleIntersection(entries),
                    {
                        rootMargin: '50px',
                        threshold: this.lazyLoadThreshold
                    }
                );
            }
        },

        // Handle intersection events
        handleIntersection(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const component = entry.target.dataset.lazyComponent;
                    this.loadLazyComponent(component);
                    this.intersectionObserver.unobserve(entry.target);
                }
            });
        },

        // Mark components for lazy loading
        markComponentsForLazyLoading() {
            // Mark animation components
            document.querySelectorAll('[data-lazy="animations"]').forEach(el => {
                el.dataset.lazyComponent = 'animations';
                this.intersectionObserver.observe(el);
            });

            // Mark chart components
            document.querySelectorAll('[data-lazy="charts"]').forEach(el => {
                el.dataset.lazyComponent = 'charts';
                this.intersectionObserver.observe(el);
            });

            // Mark advanced features
            document.querySelectorAll('[data-lazy="advanced"]').forEach(el => {
                el.dataset.lazyComponent = 'advancedFeatures';
                this.intersectionObserver.observe(el);
            });

            // Mark non-critical UI elements
            document.querySelectorAll('[data-lazy="ui"]').forEach(el => {
                el.dataset.lazyComponent = 'nonCriticalUI';
                this.intersectionObserver.observe(el);
            });
        },

        // Load lazy component based on type
        async loadLazyComponent(componentType) {
            if (this.lazyLoadedComponents[componentType]) {
                return; // Already loaded
            }

            try {
                switch(componentType) {
                    case 'animations':
                        await this.loadAnimationComponents();
                        break;
                    case 'charts':
                        await this.loadChartComponents();
                        break;
                    case 'advancedFeatures':
                        await this.loadAdvancedFeatures();
                        break;
                    case 'nonCriticalUI':
                        await this.loadNonCriticalUI();
                        break;
                }
                
                this.lazyLoadedComponents[componentType] = true;
                console.log(`Lazy loaded: ${componentType}`);
            } catch (error) {
                console.error(`Failed to lazy load ${componentType}:`, error);
            }
        },

        // Load animation components
        async loadAnimationComponents() {
            if (this.isSlowConnection) {
                return; // Skip animations on slow connections
            }

            // Simulate loading animation components
            await this.simulateModuleLoad('animations', 300);
            
            // Enable animations
            document.querySelectorAll('[data-lazy="animations"]').forEach(el => {
                el.classList.add('animate-loaded');
                el.style.opacity = '1';
            });
        },

        // Load chart components
        async loadChartComponents() {
            if (this.isSlowConnection) {
                return; // Skip charts on slow connections
            }

            // Simulate loading chart components
            await this.simulateModuleLoad('charts', 400);
            
            // Enable charts
            document.querySelectorAll('[data-lazy="charts"]').forEach(el => {
                el.classList.add('chart-loaded');
                el.style.opacity = '1';
            });
        },

        // Load advanced features
        async loadAdvancedFeatures() {
            if (!this.isFastConnection) {
                return; // Only load on fast connections
            }

            // Simulate loading advanced features
            await this.simulateModuleLoad('advanced', 600);
            
            // Enable advanced features
            document.querySelectorAll('[data-lazy="advanced"]').forEach(el => {
                el.classList.add('advanced-loaded');
                el.style.opacity = '1';
            });
        },

        // Load non-critical UI elements
        async loadNonCriticalUI() {
            // Simulate loading non-critical UI
            await this.simulateModuleLoad('ui', 200);
            
            // Enable non-critical UI
            document.querySelectorAll('[data-lazy="ui"]').forEach(el => {
                el.classList.add('ui-loaded');
                el.style.opacity = '1';
            });
        },

        // Reset lazy loading state
        resetLazyLoading() {
            // Reset component states
            Object.keys(this.lazyLoadedComponents).forEach(key => {
                this.lazyLoadedComponents[key] = false;
            });

            // Remove loaded classes
            document.querySelectorAll('.animate-loaded, .chart-loaded, .advanced-loaded, .ui-loaded').forEach(el => {
                el.classList.remove('animate-loaded', 'chart-loaded', 'advanced-loaded', 'ui-loaded');
                el.style.opacity = '0.5';
            });

            // Reinitialize lazy loading
            this.initLazyLoading();
        },

        // Caching strategies for different connection types (Task 4.3)
        initCachingStrategy() {
            // Set cache strategy based on current connection speed
            this.setCacheStrategy();
            
            // Initialize cache management
            this.initCacheManagement();
            
            // Preload critical resources if needed
            this.preloadCriticalResources();
            
            console.log('Caching strategy initialized');
        },

        // Set cache strategy based on connection speed
        setCacheStrategy() {
            let strategyKey = 'medium'; // Default
            
            if (this.isSlowConnection) {
                strategyKey = 'slow';
            } else if (this.isFastConnection) {
                strategyKey = 'fast';
            }
            
            this.currentCacheStrategy = this.cacheStrategies[strategyKey];
            console.log(`Cache strategy set to: ${strategyKey}`);
        },

        // Initialize cache management
        initCacheManagement() {
            // Clean expired cache entries
            this.cleanExpiredCache();
            
            // Monitor cache size
            this.monitorCacheSize();
            
            // Setup cache cleanup interval
            this.setupCacheCleanup();
        },

        // Cache a resource
        cacheResource(key, data, metadata = {}) {
            const cacheEntry = {
                data: data,
                timestamp: Date.now(),
                metadata: {
                    size: this.calculateSize(data),
                    type: metadata.type || 'unknown',
                    priority: metadata.priority || 'normal',
                    ...metadata
                }
            };
            
            // Check if we should cache based on strategy
            if (this.shouldCache(cacheEntry)) {
                this.cache.set(key, cacheEntry);
                console.log(`Cached resource: ${key}`);
            }
        },

        // Get a cached resource
        getCachedResource(key) {
            const entry = this.cache.get(key);
            
            if (!entry) {
                return null;
            }
            
            // Check if cache entry is still valid
            if (this.isCacheEntryValid(entry)) {
                console.log(`Cache hit: ${key}`);
                return entry.data;
            } else {
                // Remove expired entry
                this.cache.delete(key);
                console.log(`Cache expired: ${key}`);
                return null;
            }
        },

        // Check if we should cache based on current strategy
        shouldCache(entry) {
            if (!this.currentCacheStrategy) {
                return false;
            }
            
            // Don't cache if it would exceed max cache size
            if (this.getCurrentCacheSize() + entry.metadata.size > this.currentCacheStrategy.maxCacheSize) {
                return false;
            }
            
            // For fast connections, only cache high priority items
            if (this.isFastConnection && entry.metadata.priority !== 'high') {
                return false;
            }
            
            return true;
        },

        // Check if cache entry is still valid
        isCacheEntryValid(entry) {
            const age = Date.now() - entry.timestamp;
            return age < this.currentCacheStrategy.cacheTime;
        },

        // Calculate size of data
        calculateSize(data) {
            if (typeof data === 'string') {
                return new Blob([data]).size;
            } else if (data instanceof ArrayBuffer) {
                return data.byteLength;
            } else if (data instanceof Blob) {
                return data.size;
            } else {
                return JSON.stringify(data).length;
            }
        },

        // Get current cache size
        getCurrentCacheSize() {
            let totalSize = 0;
            for (const [key, entry] of this.cache) {
                totalSize += entry.metadata.size;
            }
            return totalSize;
        },

        // Clean expired cache entries
        cleanExpiredCache() {
            const now = Date.now();
            for (const [key, entry] of this.cache) {
                if (now - entry.timestamp > this.currentCacheStrategy.cacheTime) {
                    this.cache.delete(key);
                    console.log(`Cleaned expired cache: ${key}`);
                }
            }
        },

        // Monitor cache size and clean if needed
        monitorCacheSize() {
            const currentSize = this.getCurrentCacheSize();
            const maxSize = this.currentCacheStrategy.maxCacheSize;
            
            if (currentSize > maxSize * 0.9) { // Clean when 90% full
                this.cleanOldestCache();
            }
        },

        // Clean oldest cache entries
        cleanOldestCache() {
            const entries = Array.from(this.cache.entries());
            entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
            
            // Remove oldest 25% of entries
            const toRemove = Math.ceil(entries.length * 0.25);
            for (let i = 0; i < toRemove; i++) {
                this.cache.delete(entries[i][0]);
            }
            
            console.log(`Cleaned ${toRemove} oldest cache entries`);
        },

        // Setup cache cleanup interval
        setupCacheCleanup() {
            // Clean cache every 5 minutes
            setInterval(() => {
                this.cleanExpiredCache();
                this.monitorCacheSize();
            }, 5 * 60 * 1000);
        },

        // Preload critical resources
        async preloadCriticalResources() {
            if (!this.currentCacheStrategy.preloadCritical) {
                return;
            }
            
            const criticalResources = [
                { url: '/styles.css', type: 'css', priority: 'high' },
                { url: '/app.js', type: 'js', priority: 'high' }
            ];
            
            for (const resource of criticalResources) {
                try {
                    const response = await fetch(resource.url);
                    const data = await response.text();
                    this.cacheResource(resource.url, data, resource);
                    console.log(`Preloaded critical resource: ${resource.url}`);
                } catch (error) {
                    console.error(`Failed to preload ${resource.url}:`, error);
                }
            }
        },

        // Reset caching strategy
        resetCachingStrategy() {
            // Clear current cache
            this.cache.clear();
            
            // Reinitialize with new strategy
            this.initCachingStrategy();
        },

        // Bundle size optimization for slow connections (Task 4.4)
        initBundleOptimization() {
            // Set bundle configuration based on connection speed
            this.setBundleConfiguration();
            
            // Calculate current bundle size
            this.calculateBundleSize();
            
            // Apply bundle optimizations
            this.applyBundleOptimizations();
            
            console.log('Bundle optimization initialized');
        },

        // Set bundle configuration based on connection speed
        setBundleConfiguration() {
            let configKey = 'medium'; // Default
            
            if (this.isSlowConnection) {
                configKey = 'slow';
            } else if (this.isFastConnection) {
                configKey = 'fast';
            }
            
            this.currentBundleConfig = this.bundleOptimization[configKey];
            console.log(`Bundle configuration set to: ${configKey}`);
        },

        // Calculate current bundle size
        calculateBundleSize() {
            // Simulate bundle size calculation
            const baseSize = 25 * 1024; // 25KB base
            let featureSize = 0;
            
            if (this.coreFeaturesEnabled) {
                featureSize += 30 * 1024; // 30KB for core features
            }
            
            if (this.enhancedFeaturesEnabled) {
                featureSize += 50 * 1024; // 50KB for enhanced features
            }
            
            this.bundleSize = baseSize + featureSize;
            console.log(`Current bundle size: ${this.bundleSize} bytes`);
        },

        // Apply bundle optimizations
        applyBundleOptimizations() {
            // Disable features that exceed bundle size limit
            this.optimizeFeatureLoading();
            
            // Apply compression settings
            this.applyCompressionSettings();
            
            // Apply minification settings
            this.applyMinificationSettings();
            
            // Monitor bundle size
            this.monitorBundleSize();
        },

        // Optimize feature loading based on bundle size
        optimizeFeatureLoading() {
            const maxSize = this.currentBundleConfig.maxBundleSize;
            
            if (this.bundleSize > maxSize) {
                console.log(`Bundle size (${this.bundleSize}) exceeds limit (${maxSize}), optimizing...`);
                
                // Disable enhanced features if bundle is too large
                if (this.enhancedFeaturesEnabled && this.bundleSize > maxSize * 0.8) {
                    this.enhancedFeaturesEnabled = false;
                    console.log('Disabled enhanced features to reduce bundle size');
                }
                
                // Disable core features if still too large
                if (this.coreFeaturesEnabled && this.bundleSize > maxSize * 0.9) {
                    this.coreFeaturesEnabled = false;
                    console.log('Disabled core features to reduce bundle size');
                }
                
                // Recalculate bundle size
                this.calculateBundleSize();
            }
        },

        // Apply compression settings
        applyCompressionSettings() {
            const compression = this.currentBundleConfig.compression;
            
            switch(compression) {
                case 'aggressive':
                    this.enableAggressiveCompression();
                    break;
                case 'standard':
                    this.enableStandardCompression();
                    break;
                case 'light':
                    this.enableLightCompression();
                    break;
            }
        },

        // Enable aggressive compression for slow connections
        enableAggressiveCompression() {
            // Simulate aggressive compression
            this.bundleSize = Math.floor(this.bundleSize * 0.6); // 40% reduction
            console.log('Applied aggressive compression');
        },

        // Enable standard compression for medium connections
        enableStandardCompression() {
            // Simulate standard compression
            this.bundleSize = Math.floor(this.bundleSize * 0.8); // 20% reduction
            console.log('Applied standard compression');
        },

        // Enable light compression for fast connections
        enableLightCompression() {
            // Simulate light compression
            this.bundleSize = Math.floor(this.bundleSize * 0.95); // 5% reduction
            console.log('Applied light compression');
        },

        // Apply minification settings
        applyMinificationSettings() {
            if (this.currentBundleConfig.minify) {
                // Simulate minification
                this.bundleSize = Math.floor(this.bundleSize * 0.9); // 10% reduction
                console.log('Applied minification');
            }
        },

        // Monitor bundle size
        monitorBundleSize() {
            const maxSize = this.currentBundleConfig.maxBundleSize;
            const percentage = (this.bundleSize / maxSize) * 100;
            
            if (percentage > 90) {
                console.warn(`Bundle size is ${percentage.toFixed(1)}% of limit`);
                this.showBundleWarning(percentage);
            } else {
                console.log(`Bundle size is ${percentage.toFixed(1)}% of limit`);
            }
        },

        // Show bundle size warning
        showBundleWarning(percentage) {
            const warning = document.createElement('div');
            warning.className = 'bundle-warning';
            warning.textContent = `Bundle size warning: ${percentage.toFixed(1)}% of limit`;
            warning.style.cssText = `
                position: fixed;
                top: 120px;
                right: 20px;
                background: #f59e0b;
                color: white;
                padding: 8px 16px;
                border-radius: 8px;
                font-size: 12px;
                z-index: 1000;
                animation: slideIn 0.3s ease-out;
            `;
            
            document.body.appendChild(warning);
            
            // Remove after 5 seconds
            setTimeout(() => {
                warning.remove();
            }, 5000);
        },

        // Reset bundle optimization
        resetBundleOptimization() {
            // Reset feature flags
            this.coreFeaturesEnabled = false;
            this.enhancedFeaturesEnabled = false;
            
            // Reinitialize bundle optimization
            this.initBundleOptimization();
        },

        // Resource hints implementation (Task 4.5)
        initResourceHints() {
            // Set resource hint configuration based on connection speed
            this.setResourceHintConfiguration();
            
            // Apply resource hints based on configuration
            this.applyResourceHints();
            
            // Setup prefetching for next page resources
            this.setupPrefetching();
            
            console.log('Resource hints initialized');
        },

        // Set resource hint configuration based on connection speed
        setResourceHintConfiguration() {
            let configKey = 'medium'; // Default
            
            if (this.isSlowConnection) {
                configKey = 'slow';
            } else if (this.isFastConnection) {
                configKey = 'fast';
            }
            
            this.currentResourceHintConfig = this.resourceHints[configKey];
            console.log(`Resource hint configuration set to: ${configKey}`);
        },

        // Apply resource hints based on configuration
        applyResourceHints() {
            const config = this.currentResourceHintConfig;
            
            // Preload critical resources
            if (config.preloadCritical) {
                this.preloadCriticalResources();
            }
            
            // Preload core resources
            if (config.preloadCore) {
                setTimeout(() => {
                    this.preloadCoreResources();
                }, config.preloadDelay);
            }
            
            // Prefetch images
            if (config.prefetchImages) {
                setTimeout(() => {
                    this.prefetchImages();
                }, config.preloadDelay + 200);
            }
        },

        // Preload critical resources
        preloadCriticalResources() {
            const criticalResources = [
                { href: '/styles.css', as: 'style' },
                { href: '/app.js', as: 'script' }
            ];
            
            criticalResources.forEach(resource => {
                this.addPreloadLink(resource.href, resource.as);
            });
        },

        // Preload core resources
        preloadCoreResources() {
            const coreResources = [
                { href: '/core-modules.js', as: 'script' },
                { href: '/core-styles.css', as: 'style' }
            ];
            
            coreResources.forEach(resource => {
                if (this.shouldPreloadResource(resource.href)) {
                    this.addPreloadLink(resource.href, resource.as);
                }
            });
        },

        // Prefetch images
        prefetchImages() {
            const images = [
                '/images/hero-bg.jpg',
                '/images/logo.png',
                '/images/feature-icons.svg'
            ];
            
            images.forEach(image => {
                if (this.shouldPreloadResource(image)) {
                    this.addPrefetchLink(image, 'image');
                }
            });
        },

        // Add preload link to document head
        addPreloadLink(href, as) {
            if (this.preloadedResources.has(href)) {
                return; // Already preloaded
            }
            
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = href;
            link.as = as;
            
            if (as === 'script') {
                link.crossOrigin = 'anonymous';
            }
            
            document.head.appendChild(link);
            this.preloadedResources.add(href);
            
            console.log(`Preloaded resource: ${href}`);
        },

        // Add prefetch link to document head
        addPrefetchLink(href, as) {
            if (this.preloadedResources.has(href)) {
                return; // Already prefetched
            }
            
            const link = document.createElement('link');
            link.rel = 'prefetch';
            link.href = href;
            link.as = as;
            
            document.head.appendChild(link);
            this.preloadedResources.add(href);
            
            console.log(`Prefetched resource: ${href}`);
        },

        // Check if resource should be preloaded based on size limits
        shouldPreloadResource(href) {
            // Simulate size check - in real implementation, you'd check actual file sizes
            const estimatedSize = this.estimateResourceSize(href);
            return estimatedSize <= this.currentResourceHintConfig.maxPreloadSize;
        },

        // Estimate resource size (simulation)
        estimateResourceSize(href) {
            if (href.endsWith('.css')) return 5 * 1024; // 5KB
            if (href.endsWith('.js')) return 15 * 1024; // 15KB
            if (href.endsWith('.jpg') || href.endsWith('.png')) return 25 * 1024; // 25KB
            if (href.endsWith('.svg')) return 2 * 1024; // 2KB
            return 10 * 1024; // Default 10KB
        },

        // Setup prefetching for next page resources
        setupPrefetching() {
            const config = this.currentResourceHintConfig;
            
            if (!config.prefetchNext) {
                return;
            }
            
            // Prefetch likely next page resources
            const nextPageResources = [
                '/dashboard.html',
                '/settings.html',
                '/about.html'
            ];
            
            nextPageResources.forEach(resource => {
                setTimeout(() => {
                    this.addPrefetchLink(resource, 'document');
                }, config.preloadDelay + 1000);
            });
        },

        // Remove existing resource hints
        removeResourceHints() {
            // Remove preload links
            document.querySelectorAll('link[rel="preload"]').forEach(link => {
                link.remove();
            });
            
            // Remove prefetch links
            document.querySelectorAll('link[rel="prefetch"]').forEach(link => {
                link.remove();
            });
            
            // Clear preloaded resources set
            this.preloadedResources.clear();
            
            console.log('Resource hints removed');
        },

        // Reset resource hints
        resetResourceHints() {
            // Remove existing hints
            this.removeResourceHints();
            
            // Reinitialize with new configuration
            this.initResourceHints();
        },

        // Service worker implementation (Task 4.6)
        initServiceWorker() {
            // Check if service workers are supported
            if (!('serviceWorker' in navigator)) {
                console.log('Service workers not supported');
                return;
            }
            
            // Register service worker
            this.registerServiceWorker();
            
            // Setup service worker message handling
            this.setupServiceWorkerMessaging();
            
            // Monitor online/offline status
            this.monitorConnectionStatus();
            
            console.log('Service worker initialized');
        },

        // Register service worker
        async registerServiceWorker() {
            try {
                const registration = await navigator.serviceWorker.register('/sw.js');
                this.serviceWorker.registered = true;
                
                console.log('Service worker registered:', registration);
                
                // Handle service worker updates
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            console.log('New service worker available');
                            this.showServiceWorkerUpdate();
                        }
                    });
                });
                
            } catch (error) {
                console.error('Service worker registration failed:', error);
            }
        },

        // Setup service worker messaging
        setupServiceWorkerMessaging() {
            // Listen for messages from service worker
            navigator.serviceWorker.addEventListener('message', event => {
                if (event.data.type === 'STRATEGY_UPDATED') {
                    this.serviceWorker.strategy = event.data.strategy;
                    console.log('Service worker strategy updated to:', event.data.strategy);
                }
            });
            
            // Send strategy updates to service worker
            this.updateServiceWorkerStrategy();
        },

        // Update service worker strategy based on connection speed
        updateServiceWorkerStrategy() {
            if (!this.serviceWorker.registered) {
                return;
            }
            
            let strategy = 'medium'; // Default
            
            if (this.isSlowConnection) {
                strategy = 'slow';
            } else if (this.isFastConnection) {
                strategy = 'fast';
            }
            
            if (strategy !== this.serviceWorker.strategy) {
                this.serviceWorker.strategy = strategy;
                
                // Send message to service worker
                if (navigator.serviceWorker.controller) {
                    navigator.serviceWorker.controller.postMessage({
                        type: 'UPDATE_STRATEGY',
                        strategy: strategy
                    });
                }
                
                console.log('Service worker strategy updated to:', strategy);
            }
        },

        // Monitor connection status
        monitorConnectionStatus() {
            // Monitor online/offline events
            window.addEventListener('online', () => {
                this.serviceWorker.offlineMode = false;
                console.log('Connection restored');
                this.updateDisplay();
            });
            
            window.addEventListener('offline', () => {
                this.serviceWorker.offlineMode = true;
                console.log('Connection lost - offline mode');
                this.updateDisplay();
            });
            
            // Check initial connection status
            this.serviceWorker.offlineMode = !navigator.onLine;
        },

        // Show service worker update notification
        showServiceWorkerUpdate() {
            // Create update notification
            const notification = document.createElement('div');
            notification.className = 'fixed top-4 right-4 bg-blue-500 text-white p-4 rounded-lg shadow-lg z-50';
            notification.innerHTML = `
                <div class="flex items-center space-x-3">
                    <div>
                        <h3 class="font-semibold">App Update Available</h3>
                        <p class="text-sm">A new version is ready to install.</p>
                    </div>
                    <button onclick="this.parentElement.parentElement.remove(); window.location.reload();" 
                            class="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm">
                        Update
                    </button>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Auto-remove after 10 seconds
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 10000);
        },

        // Enable background sync
        enableBackgroundSync() {
            if (!('serviceWorker' in navigator) || !('sync' in window.ServiceWorkerRegistration.prototype)) {
                console.log('Background sync not supported');
                return;
            }
            
            navigator.serviceWorker.ready.then(registration => {
                return registration.sync.register('background-sync');
            }).then(() => {
                this.serviceWorker.backgroundSync = true;
                console.log('Background sync enabled');
            }).catch(error => {
                console.error('Background sync registration failed:', error);
            });
        },

        // Cache resources for offline use
        async cacheResourcesForOffline() {
            if (!this.serviceWorker.registered) {
                return;
            }
            
            const resourcesToCache = [
                '/',
                '/index.html',
                '/styles.css',
                '/app.js'
            ];
            
            try {
                // Send cache request to service worker
                if (navigator.serviceWorker.controller) {
                    navigator.serviceWorker.controller.postMessage({
                        type: 'CACHE_RESOURCES',
                        resources: resourcesToCache
                    });
                }
                
                console.log('Resources queued for offline caching');
            } catch (error) {
                console.error('Failed to cache resources:', error);
            }
        },

        // Get service worker status
        getServiceWorkerStatus() {
            if (!this.serviceWorker.registered) {
                return 'Not Registered';
            }
            
            if (this.serviceWorker.offlineMode) {
                return 'Offline Mode';
            }
            
            return `Strategy: ${this.serviceWorker.strategy}`;
        },

        // Reset service worker
        resetServiceWorker() {
            // Update strategy based on current connection speed
            this.updateServiceWorkerStrategy();
            
            // Cache resources if offline
            if (this.serviceWorker.offlineMode) {
                this.cacheResourcesForOffline();
            }
        },

        // Get speed simulation status (Task 5.1)
        getSpeedSimulationStatus() {
            if (window.speedSimulator) {
                const status = window.speedSimulator.getSimulationStatus();
                if (status.isSimulating) {
                    return `Simulating: ${status.currentSimulation.description}`;
                }
            }
            return 'No Simulation';
        },

        // Get performance metrics (Task 5.2)
        getPerformanceMetrics() {
            if (window.performanceMonitor) {
                const metrics = window.performanceMonitor.getMetrics();
                return {
                    lcp: metrics.coreWebVitals.lcp,
                    fid: metrics.coreWebVitals.fid,
                    cls: metrics.coreWebVitals.cls,
                    fcp: metrics.coreWebVitals.fcp,
                    ttfb: metrics.coreWebVitals.ttfb,
                    resourceCount: metrics.resourceMetrics.totalResources,
                    totalSize: metrics.resourceMetrics.totalSize,
                    loadTime: metrics.resourceMetrics.loadTime,
                    cacheHitRate: metrics.resourceMetrics.cacheHitRate,
                    errorRate: metrics.resourceMetrics.errorRate,
                    frameRate: metrics.userExperience.animationFrameRate,
                    memoryUsage: metrics.userExperience.memoryUsage
                };
            }
            return null;
        },

        // Get performance score (Task 5.2)
        getPerformanceScore() {
            const metrics = this.getPerformanceMetrics();
            if (!metrics) return 0;
            
            let score = 100;
            
            // LCP scoring (good: <2.5s, needs improvement: 2.5-4s, poor: >4s)
            if (metrics.lcp) {
                if (metrics.lcp > 4000) score -= 30;
                else if (metrics.lcp > 2500) score -= 15;
            }
            
            // FID scoring (good: <100ms, needs improvement: 100-300ms, poor: >300ms)
            if (metrics.fid) {
                if (metrics.fid > 300) score -= 25;
                else if (metrics.fid > 100) score -= 10;
            }
            
            // CLS scoring (good: <0.1, needs improvement: 0.1-0.25, poor: >0.25)
            if (metrics.cls) {
                if (metrics.cls > 0.25) score -= 20;
                else if (metrics.cls > 0.1) score -= 10;
            }
            
            // FCP scoring (good: <1.8s, needs improvement: 1.8-3s, poor: >3s)
            if (metrics.fcp) {
                if (metrics.fcp > 3000) score -= 15;
                else if (metrics.fcp > 1800) score -= 8;
            }
            
            // TTFB scoring (good: <800ms, needs improvement: 800-1800ms, poor: >1800ms)
            if (metrics.ttfb) {
                if (metrics.ttfb > 1800) score -= 10;
                else if (metrics.ttfb > 800) score -= 5;
            }
            
            return Math.max(0, Math.min(100, score));
        },

        // Get network test results (Task 5.3)
        getNetworkTestResults() {
            if (window.networkTester) {
                return window.networkTester.getTestResults();
            }
            return null;
        },

        // Get test status (Task 5.3)
        getNetworkTestStatus() {
            if (window.networkTester) {
                return window.networkTester.isRunning ? 'Running Tests' : 'Ready';
            }
            return 'Not Available';
        },

        // Get optimization validation results (Task 5.4)
        getOptimizationValidationResults() {
            if (window.optimizationValidator) {
                return window.optimizationValidator.getValidationResults();
            }
            return null;
        },

        // Get optimization effectiveness score (Task 5.4)
        getOptimizationEffectivenessScore() {
            const results = this.getOptimizationValidationResults();
            if (!results || !results.effectiveness) return 0;
            
            let totalScore = 0;
            let featureCount = 0;
            
            for (const [feature, effectiveness] of Object.entries(results.effectiveness)) {
                if (effectiveness.effectiveness !== undefined) {
                    totalScore += effectiveness.effectiveness;
                    featureCount++;
                }
            }
            
            return featureCount > 0 ? Math.round(totalScore / featureCount) : 0;
        },

        // Get validation status (Task 5.4)
        getOptimizationValidationStatus() {
            if (window.optimizationValidator) {
                return window.optimizationValidator.isValidating ? 'Validating' : 'Ready';
            }
            return 'Not Available';
        },

        // Get browser compatibility results (Task 5.5)
        getBrowserCompatibilityResults() {
            if (window.browserCompatibilityTester) {
                return window.browserCompatibilityTester.getCompatibilityResults();
            }
            return null;
        },

        // Get browser compatibility score (Task 5.5)
        getBrowserCompatibilityScore() {
            const results = this.getBrowserCompatibilityResults();
            if (results && results.performance) {
                return results.performance.compatibilityScore || 0;
            }
            return 0;
        },

        // Get browser info (Task 5.5)
        getBrowserInfo() {
            if (window.browserCompatibilityTester) {
                return window.browserCompatibilityTester.browserInfo;
            }
            return { name: 'unknown', version: 'unknown' };
        },

        // Get mobile device results (Task 5.6)
        getMobileDeviceResults() {
            if (window.mobileDeviceTester) {
                return window.mobileDeviceTester.getMobileResults();
            }
            return null;
        },

        // Get mobile device score (Task 5.6)
        getMobileDeviceScore() {
            const results = this.getMobileDeviceResults();
            if (results && results.performance) {
                return results.performance.mobileScore || 0;
            }
            return 0;
        },

        // Get device info (Task 5.6)
        getDeviceInfo() {
            if (window.mobileDeviceTester) {
                return window.mobileDeviceTester.deviceInfo;
            }
            return { isMobile: false, isTablet: false, isPhone: false };
        },

        // Toggle status panel (Task 6.1)
        toggleStatusPanel() {
            this.statusPanelOpen = !this.statusPanelOpen;
        },

        // Open Speed Simulator (moved from main grid to config panel)
        openSpeedSimulator() {
            console.log('Opening Speed Simulator...');
            this.showFeedback('Speed Simulator opened - check console for controls', 'info');
            
            // You can implement a proper settings panel or modal here
            // For now, just show feedback that it's available in the menu
        },

        // Toggle Testing Tools Side Panel
        toggleTestingPanel() {
            this.testingPanelOpen = !this.testingPanelOpen;
            console.log('Testing panel toggled:', this.testingPanelOpen);
        },

        // Toggle individual testing section
        toggleTestingSection(sectionName) {
            this.testingSections[sectionName] = !this.testingSections[sectionName];
            console.log(`Testing section ${sectionName} toggled:`, this.testingSections[sectionName]);
        },

        // User Analytics methods (Grid Item 4)
        viewUserMetrics() {
            console.log('Viewing user metrics...');
            this.showFeedback('User metrics displayed', 'info');
        },

        viewBehaviorAnalytics() {
            console.log('Viewing behavior analytics...');
            this.showFeedback('Behavior analytics displayed', 'info');
        },

        viewConversionMetrics() {
            console.log('Viewing conversion metrics...');
            this.showFeedback('Conversion metrics displayed', 'info');
        },

        exportAnalyticsReport() {
            console.log('Exporting analytics report...');
            this.showFeedback('Analytics report exported', 'success');
        },

        // Loading state management (Task 6.2)
        setLoadingState(state, isLoading) {
            this.loadingStates[state] = isLoading;
            this.updateLoadingProgress();
        },

        updateLoadingProgress() {
            const states = Object.values(this.loadingStates);
            const total = states.length;
            const current = states.filter(state => state).length;
            this.loadingProgress.current = current;
            this.loadingProgress.total = total;
            this.loadingProgress.percentage = Math.round((current / total) * 100);
            
            // Determine current stage
            if (this.loadingStates.initial) {
                this.loadingProgress.stage = 'initializing';
            } else if (this.loadingStates.optimization) {
                this.loadingProgress.stage = 'optimizing';
            } else if (this.loadingStates.features) {
                this.loadingProgress.stage = 'loading features';
            } else if (this.loadingStates.content) {
                this.loadingProgress.stage = 'loading content';
            } else if (this.loadingStates.images) {
                this.loadingProgress.stage = 'loading images';
            } else if (this.loadingStates.animations) {
                this.loadingProgress.stage = 'loading animations';
            } else if (this.loadingStates.charts) {
                this.loadingProgress.stage = 'loading charts';
            } else if (this.loadingStates.modules) {
                this.loadingProgress.stage = 'loading modules';
            } else {
                this.loadingProgress.stage = 'complete';
            }
        },

        // Start loading sequence based on connection speed
        startLoadingSequence() {
            this.setLoadingState('initial', true);
            
            // Simulate loading based on connection speed
            const loadingDelay = this.isSlowConnection ? 2000 : this.isMediumConnection ? 1000 : 500;
            
            setTimeout(() => {
                this.setLoadingState('initial', false);
                this.setLoadingState('optimization', true);
                
                setTimeout(() => {
                    this.setLoadingState('optimization', false);
                    this.setLoadingState('features', true);
                    
                    setTimeout(() => {
                        this.setLoadingState('features', false);
                        this.setLoadingState('content', true);
                        
                        setTimeout(() => {
                            this.setLoadingState('content', false);
                            
                            // Load additional features based on connection speed
                            if (!this.isSlowConnection) {
                                this.setLoadingState('images', true);
                                setTimeout(() => {
                                    this.setLoadingState('images', false);
                                    
                                    if (this.isFastConnection) {
                                        this.setLoadingState('animations', true);
                                        setTimeout(() => {
                                            this.setLoadingState('animations', false);
                                            
                                            this.setLoadingState('charts', true);
                                            setTimeout(() => {
                                                this.setLoadingState('charts', false);
                                                this.setLoadingState('modules', true);
                                                
                                                setTimeout(() => {
                                                    this.setLoadingState('modules', false);
                                                }, 500);
                                            }, 800);
                                        }, 600);
                                    }
                                }, 1000);
                            }
                        }, 800);
                    }, 600);
                }, 400);
            }, loadingDelay);
        },

        // Get loading state for UI display
        getLoadingState() {
            return {
                isLoading: Object.values(this.loadingStates).some(state => state),
                progress: this.loadingProgress,
                currentStage: this.loadingProgress.stage
            };
        },

        // Reset all loading states
        resetLoadingStates() {
            Object.keys(this.loadingStates).forEach(key => {
                this.loadingStates[key] = false;
            });
            this.loadingProgress = {
                current: 0,
                total: 0,
                percentage: 0,
                stage: 'initializing'
            };
        },

        // User feedback system (Task 6.3)
        showFeedback(message, type = 'info', duration = 4000) {
            const feedback = {
                id: Date.now(),
                message: message,
                type: type,
                timestamp: new Date(),
                duration: duration
            };
            
            this.feedback.currentFeedback = feedback;
            this.feedback.feedbackType = type;
            this.feedback.showFeedback = true;
            this.feedback.feedbackHistory.unshift(feedback);
            
            // Keep only last 10 feedback items
            if (this.feedback.feedbackHistory.length > 10) {
                this.feedback.feedbackHistory = this.feedback.feedbackHistory.slice(0, 10);
            }
            
            // Auto-hide feedback after duration
            setTimeout(() => {
                this.hideFeedback();
            }, duration);
            
            console.log(`Feedback: ${type.toUpperCase()} - ${message}`);
        },

        hideFeedback() {
            this.feedback.showFeedback = false;
            setTimeout(() => {
                this.feedback.currentFeedback = null;
            }, 300); // Wait for animation to complete
        },

        // Connection speed change feedback
        showConnectionChangeFeedback(oldSpeed, newSpeed) {
            const speedNames = {
                'slow': '2G',
                'medium': '3G', 
                'fast': '4G'
            };
            
            const oldName = speedNames[oldSpeed] || oldSpeed;
            const newName = speedNames[newSpeed] || newSpeed;
            
            let message = '';
            let type = 'info';
            
            if (newSpeed === 'fast') {
                message = `🚀 Connection upgraded to ${newName}! Enhanced features are now available.`;
                type = 'success';
            } else if (newSpeed === 'medium') {
                message = `📶 Connection changed to ${newName}. Balanced performance mode activated.`;
                type = 'info';
            } else if (newSpeed === 'slow') {
                message = `🐌 Connection limited to ${newName}. Lightweight mode enabled for better performance.`;
                type = 'warning';
            }
            
            this.showFeedback(message, type, 5000);
        },

        // Optimization feedback
        showOptimizationFeedback(optimizationType, improvement) {
            const messages = {
                'code-splitting': `⚡ Code splitting applied! ${improvement}% faster loading.`,
                'lazy-loading': `🎯 Lazy loading enabled! ${improvement}% less initial load.`,
                'caching': `💾 Smart caching activated! ${improvement}% faster repeat visits.`,
                'bundle-optimization': `📦 Bundle optimized! ${improvement}% smaller download.`,
                'resource-hints': `🔗 Resource hints applied! ${improvement}% faster resource loading.`,
                'service-worker': `🔄 Service worker active! Offline support enabled.`
            };
            
            const message = messages[optimizationType] || `✅ ${optimizationType} optimization applied!`;
            this.showFeedback(message, 'success', 4000);
        },

        // Performance feedback
        showPerformanceFeedback(metric, value, improvement) {
            const messages = {
                'lcp': `⚡ Page loads ${improvement}% faster! (${value}ms)`,
                'fid': `🎯 Interactions are ${improvement}% more responsive! (${value}ms)`,
                'cls': `📐 Layout stability improved by ${improvement}%!`,
                'fcp': `🚀 First content appears ${improvement}% faster! (${value}ms)`,
                'ttfb': `🌐 Server response ${improvement}% faster! (${value}ms)`
            };
            
            const message = messages[metric] || `📊 ${metric} improved by ${improvement}%!`;
            this.showFeedback(message, 'success', 4000);
        },

        // Feature availability feedback
        showFeatureFeedback(feature, available) {
            if (available) {
                this.showFeedback(`✨ ${feature} feature is now available!`, 'success', 3000);
            } else {
                this.showFeedback(`⚠️ ${feature} feature disabled for better performance.`, 'warning', 3000);
            }
        },

        // Error feedback
        showErrorFeedback(error, context) {
            const message = `❌ ${context}: ${error}`;
            this.showFeedback(message, 'error', 6000);
        },

        // Get feedback history
        getFeedbackHistory() {
            return this.feedback.feedbackHistory;
        },

        // Clear feedback history
        clearFeedbackHistory() {
            this.feedback.feedbackHistory = [];
        },

        // Settings panel management (Task 6.4)
        toggleSettingsPanel() {
            this.settings.panelOpen = !this.settings.panelOpen;
        },

        toggleManualMode() {
            this.settings.manualMode = !this.settings.manualMode;
            if (this.settings.manualMode) {
                this.showFeedback('🔧 Manual mode enabled. You can now override automatic optimizations.', 'info', 4000);
            } else {
                this.showFeedback('🤖 Auto mode enabled. Optimizations will be applied automatically.', 'info', 4000);
                this.resetAllOverrides();
            }
        },

        setOverride(setting, value) {
            if (this.settings.manualMode) {
                this.settings.overrides[setting] = value;
                this.applyOverrides();
                this.showFeedback(`⚙️ ${setting} override set to ${value}`, 'info', 3000);
            } else {
                this.showFeedback('⚠️ Enable manual mode to set overrides', 'warning', 3000);
            }
        },

        resetOverride(setting) {
            this.settings.overrides[setting] = null;
            this.applyOverrides();
            this.showFeedback(`🔄 ${setting} override reset to auto`, 'info', 3000);
        },

        resetAllOverrides() {
            Object.keys(this.settings.overrides).forEach(key => {
                this.settings.overrides[key] = null;
            });
            this.applyOverrides();
            this.showFeedback('🔄 All overrides reset to automatic', 'info', 3000);
        },

        applyOverrides() {
            // Apply connection speed override
            if (this.settings.overrides.connectionSpeed) {
                this.simulateConnection(this.settings.overrides.connectionSpeed);
            }

            // Apply optimization level override
            if (this.settings.overrides.optimizationLevel) {
                this.optimizationLevel = this.settings.overrides.optimizationLevel;
                this.updateConnectionStatus(this.currentLevel);
            }

            // Apply feature overrides
            if (this.settings.overrides.enableCodeSplitting !== null) {
                if (this.settings.overrides.enableCodeSplitting) {
                    this.loadCodeForConnectionSpeed(this.currentLevel);
                } else {
                    this.unloadDynamicModules();
                }
            }

            if (this.settings.overrides.enableLazyLoading !== null) {
                if (this.settings.overrides.enableLazyLoading) {
                    this.initLazyLoading();
                } else {
                    this.resetLazyLoading();
                }
            }

            if (this.settings.overrides.enableCaching !== null) {
                if (this.settings.overrides.enableCaching) {
                    this.initCachingStrategy();
                } else {
                    this.resetCachingStrategy();
                }
            }

            if (this.settings.overrides.enableServiceWorker !== null) {
                if (this.settings.overrides.enableServiceWorker) {
                    this.initServiceWorker();
                } else {
                    this.resetServiceWorker();
                }
            }
        },

        setPreference(preference, value) {
            this.settings.preferences[preference] = value;
            this.applyPreferences();
            this.showFeedback(`⚙️ ${preference} preference updated`, 'info', 3000);
        },

        applyPreferences() {
            // Apply feedback preference
            if (!this.settings.preferences.showFeedback) {
                this.feedback.showFeedback = false;
            }

            // Apply loading states preference
            if (!this.settings.preferences.showLoadingStates) {
                this.resetLoadingStates();
            }

            // Apply auto-optimize preference
            if (!this.settings.preferences.autoOptimize) {
                this.settings.manualMode = true;
            }
        },

        saveSettings() {
            const settingsData = {
                manualMode: this.settings.manualMode,
                overrides: this.settings.overrides,
                preferences: this.settings.preferences,
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem('app-settings', JSON.stringify(settingsData));
            this.showFeedback('💾 Settings saved successfully', 'success', 3000);
        },

        loadSettings() {
            const savedSettings = localStorage.getItem('app-settings');
            if (savedSettings) {
                try {
                    const settingsData = JSON.parse(savedSettings);
                    this.settings.manualMode = settingsData.manualMode || false;
                    this.settings.overrides = { ...this.settings.overrides, ...settingsData.overrides };
                    this.settings.preferences = { ...this.settings.preferences, ...settingsData.preferences };
                    this.applyOverrides();
                    this.applyPreferences();
                    this.showFeedback('📁 Settings loaded successfully', 'success', 3000);
                } catch (error) {
                    this.showErrorFeedback('Failed to load settings', 'Settings');
                }
            }
        },

        exportSettings() {
            const settingsData = {
                manualMode: this.settings.manualMode,
                overrides: this.settings.overrides,
                preferences: this.settings.preferences,
                timestamp: new Date().toISOString(),
                version: '1.0.0'
            };
            
            const blob = new Blob([JSON.stringify(settingsData, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `app-settings-${Date.now()}.json`;
            a.click();
            URL.revokeObjectURL(url);
            
            this.showFeedback('📤 Settings exported successfully', 'success', 3000);
        },

        importSettings(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const settingsData = JSON.parse(e.target.result);
                        this.settings.manualMode = settingsData.manualMode || false;
                        this.settings.overrides = { ...this.settings.overrides, ...settingsData.overrides };
                        this.settings.preferences = { ...this.settings.preferences, ...settingsData.preferences };
                        this.applyOverrides();
                        this.applyPreferences();
                        this.showFeedback('📥 Settings imported successfully', 'success', 3000);
                    } catch (error) {
                        this.showErrorFeedback('Failed to import settings', 'Settings');
                    }
                };
                reader.readAsText(file);
            }
        },

        // Accessibility management (Task 6.5)
        toggleAccessibilityPanel() {
            this.accessibility.panelOpen = !this.accessibility.panelOpen;
        },

        toggleAccessibilityFeature(feature) {
            this.accessibility.features[feature] = !this.accessibility.features[feature];
            this.applyAccessibilityFeatures();
            this.announceAccessibilityChange(feature, this.accessibility.features[feature]);
        },

        setAccessibilityPreference(preference, value) {
            this.accessibility.preferences[preference] = value;
            this.applyAccessibilityPreferences();
            this.announceAccessibilityChange(preference, value);
        },

        applyAccessibilityFeatures() {
            const body = document.body;
            const html = document.documentElement;
            
            // High contrast mode
            if (this.accessibility.features.highContrast) {
                body.classList.add('high-contrast');
                html.setAttribute('data-theme', 'high-contrast');
            } else {
                body.classList.remove('high-contrast');
                html.removeAttribute('data-theme');
            }
            
            // Reduced motion
            if (this.accessibility.features.reducedMotion) {
                body.classList.add('reduced-motion');
                html.setAttribute('data-motion', 'reduced');
            } else {
                body.classList.remove('reduced-motion');
                html.removeAttribute('data-motion');
            }
            
            // Large text
            if (this.accessibility.features.largeText) {
                body.classList.add('large-text');
                html.setAttribute('data-text-size', 'large');
            } else {
                body.classList.remove('large-text');
                html.removeAttribute('data-text-size');
            }
            
            // Color blind support
            if (this.accessibility.features.colorBlindSupport) {
                body.classList.add('colorblind-support');
                html.setAttribute('data-colorblind', 'enabled');
            } else {
                body.classList.remove('colorblind-support');
                html.removeAttribute('data-colorblind');
            }
            
            // Focus indicators
            if (this.accessibility.features.focusIndicators) {
                body.classList.add('focus-indicators');
            } else {
                body.classList.remove('focus-indicators');
            }
            
            // Screen reader optimizations
            if (this.accessibility.features.screenReader) {
                body.classList.add('screen-reader-optimized');
                this.optimizeForScreenReader();
            } else {
                body.classList.remove('screen-reader-optimized');
            }
        },

        applyAccessibilityPreferences() {
            // Announce changes preference
            if (!this.accessibility.preferences.announceChanges) {
                this.feedback.showFeedback = false;
            }
            
            // Auto focus preference
            if (this.accessibility.preferences.autoFocus) {
                this.setupAutoFocus();
            }
            
            // Tab order preference
            this.setupTabOrder();
        },

        optimizeForScreenReader() {
            // Add screen reader specific optimizations
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                if (!img.getAttribute('alt')) {
                    img.setAttribute('alt', 'Image');
                }
            });
            
            const buttons = document.querySelectorAll('button');
            buttons.forEach(button => {
                if (!button.getAttribute('aria-label') && !button.textContent.trim()) {
                    button.setAttribute('aria-label', 'Button');
                }
            });
            
            // Add live regions for dynamic content
            if (!document.getElementById('live-region')) {
                const liveRegion = document.createElement('div');
                liveRegion.id = 'live-region';
                liveRegion.setAttribute('aria-live', 'polite');
                liveRegion.setAttribute('aria-atomic', 'true');
                liveRegion.className = 'sr-only';
                document.body.appendChild(liveRegion);
            }
        },

        announceAccessibilityChange(feature, enabled) {
            if (this.accessibility.preferences.announceChanges) {
                const status = enabled ? 'enabled' : 'disabled';
                const message = `♿ ${feature} ${status}`;
                this.showFeedback(message, 'info', 3000);
                
                // Announce to screen readers
                this.announceToScreenReader(message);
            }
        },

        announceToScreenReader(message) {
            const liveRegion = document.getElementById('live-region');
            if (liveRegion) {
                liveRegion.textContent = message;
                setTimeout(() => {
                    liveRegion.textContent = '';
                }, 1000);
            }
        },

        setupKeyboardShortcuts() {
            document.addEventListener('keydown', (e) => {
                // Alt + H: Toggle high contrast
                if (e.altKey && e.key === 'h') {
                    e.preventDefault();
                    this.toggleAccessibilityFeature('highContrast');
                }
                
                // Alt + M: Toggle reduced motion
                if (e.altKey && e.key === 'm') {
                    e.preventDefault();
                    this.toggleAccessibilityFeature('reducedMotion');
                }
                
                // Alt + T: Toggle large text
                if (e.altKey && e.key === 't') {
                    e.preventDefault();
                    this.toggleAccessibilityFeature('largeText');
                }
                
                // Alt + S: Skip to content
                if (e.altKey && e.key === 's') {
                    e.preventDefault();
                    this.skipToContent();
                }
                
                // Alt + A: Open accessibility panel
                if (e.altKey && e.key === 'a') {
                    e.preventDefault();
                    this.toggleAccessibilityPanel();
                }
                
                // Alt + O: Open settings panel
                if (e.altKey && e.key === 'o') {
                    e.preventDefault();
                    this.toggleSettingsPanel();
                }
            });
        },

        skipToContent() {
            const mainContent = document.querySelector('main');
            if (mainContent) {
                mainContent.focus();
                mainContent.scrollIntoView();
                this.announceToScreenReader('Skipped to main content');
            }
        },

        setupAutoFocus() {
            // Focus management for accessibility
            const focusableElements = document.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            focusableElements.forEach(element => {
                element.addEventListener('focus', () => {
                    element.classList.add('focused');
                });
                
                element.addEventListener('blur', () => {
                    element.classList.remove('focused');
                });
            });
        },

        setupTabOrder() {
            // Ensure logical tab order
            const focusableElements = document.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            focusableElements.forEach((element, index) => {
                if (!element.hasAttribute('tabindex')) {
                    element.setAttribute('tabindex', index + 1);
                }
            });
        },

        detectAccessibilityNeeds() {
            // Detect user's accessibility preferences
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                this.accessibility.features.reducedMotion = true;
            }
            
            if (window.matchMedia('(prefers-contrast: high)').matches) {
                this.accessibility.features.highContrast = true;
            }
            
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                // Could implement dark mode support here
            }
            
            // Detect screen reader
            if (navigator.userAgent.includes('NVDA') || 
                navigator.userAgent.includes('JAWS') || 
                navigator.userAgent.includes('VoiceOver')) {
                this.accessibility.features.screenReader = true;
            }
            
            this.applyAccessibilityFeatures();
        },

        saveAccessibilitySettings() {
            const accessibilityData = {
                features: this.accessibility.features,
                preferences: this.accessibility.preferences,
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem('accessibility-settings', JSON.stringify(accessibilityData));
            this.showFeedback('♿ Accessibility settings saved', 'success', 3000);
        },

        loadAccessibilitySettings() {
            const savedSettings = localStorage.getItem('accessibility-settings');
            if (savedSettings) {
                try {
                    const accessibilityData = JSON.parse(savedSettings);
                    this.accessibility.features = { ...this.accessibility.features, ...accessibilityData.features };
                    this.accessibility.preferences = { ...this.accessibility.preferences, ...accessibilityData.preferences };
                    this.applyAccessibilityFeatures();
                    this.applyAccessibilityPreferences();
                } catch (error) {
                    console.error('Failed to load accessibility settings:', error);
                }
            }
        },

        // Progressive disclosure management (Task 6.6)
        toggleProgressiveDisclosurePanel() {
            this.progressiveDisclosure.panelOpen = !this.progressiveDisclosure.panelOpen;
        },

        setProgressiveDisclosureLevel(level) {
            if (this.progressiveDisclosure.levels[level]) {
                this.progressiveDisclosure.currentLevel = level;
                this.progressiveDisclosure.userOverride = true;
                this.applyProgressiveDisclosure();
                this.showFeedback(`📊 Progressive disclosure set to ${this.progressiveDisclosure.levels[level].name}`, 'info', 3000);
            }
        },

        autoAdjustProgressiveDisclosure() {
            if (this.progressiveDisclosure.autoAdjust && !this.progressiveDisclosure.userOverride) {
                let targetLevel = 'enhanced';
                
                if (this.isSlowConnection) {
                    targetLevel = 'essential';
                } else if (this.isMediumConnection) {
                    targetLevel = 'basic';
                } else if (this.isFastConnection) {
                    targetLevel = 'full';
                }
                
                if (this.progressiveDisclosure.currentLevel !== targetLevel) {
                    this.progressiveDisclosure.currentLevel = targetLevel;
                    this.applyProgressiveDisclosure();
                    this.showFeedback(`📊 Auto-adjusted to ${this.progressiveDisclosure.levels[targetLevel].name} mode`, 'info', 3000);
                }
            }
        },

        applyProgressiveDisclosure() {
            const currentLevel = this.progressiveDisclosure.levels[this.progressiveDisclosure.currentLevel];
            
            // Apply level-specific settings
            this.updateUIForProgressiveLevel(currentLevel);
            
            // Update connection status display
            this.updateConnectionStatus(this.currentLevel);
        },

        updateUIForProgressiveLevel(level) {
            // Hide/show elements based on progressive disclosure level
            const elements = document.querySelectorAll('[data-progressive-level]');
            elements.forEach(element => {
                const elementLevel = element.getAttribute('data-progressive-level');
                const isVisible = level.features.includes(elementLevel);
                
                if (isVisible) {
                    element.style.display = '';
                    element.classList.remove('progressive-hidden');
                } else {
                    element.style.display = 'none';
                    element.classList.add('progressive-hidden');
                }
            });
            
            // Update detail visibility
            const detailElements = document.querySelectorAll('[data-progressive-detail]');
            detailElements.forEach(element => {
                if (level.showDetails) {
                    element.style.display = '';
                    element.classList.remove('detail-hidden');
                } else {
                    element.style.display = 'none';
                    element.classList.add('detail-hidden');
                }
            });
            
            // Update image visibility
            const imageElements = document.querySelectorAll('[data-progressive-image]');
            imageElements.forEach(element => {
                if (level.showImages) {
                    element.style.display = '';
                    element.classList.remove('image-hidden');
                } else {
                    element.style.display = 'none';
                    element.classList.add('image-hidden');
                }
            });
            
            // Update animation visibility
            const animationElements = document.querySelectorAll('[data-progressive-animation]');
            animationElements.forEach(element => {
                if (level.showAnimations) {
                    element.style.display = '';
                    element.classList.remove('animation-hidden');
                } else {
                    element.style.display = 'none';
                    element.classList.add('animation-hidden');
                }
            });
            
            // Update chart visibility
            const chartElements = document.querySelectorAll('[data-progressive-chart]');
            chartElements.forEach(element => {
                if (level.showCharts) {
                    element.style.display = '';
                    element.classList.remove('chart-hidden');
                } else {
                    element.style.display = 'none';
                    element.classList.add('chart-hidden');
                }
            });
        },

        toggleProgressiveDisclosureAutoAdjust() {
            this.progressiveDisclosure.autoAdjust = !this.progressiveDisclosure.autoAdjust;
            if (this.progressiveDisclosure.autoAdjust) {
                this.progressiveDisclosure.userOverride = false;
                this.autoAdjustProgressiveDisclosure();
                this.showFeedback('📊 Auto-adjustment enabled', 'info', 3000);
            } else {
                this.showFeedback('📊 Auto-adjustment disabled', 'info', 3000);
            }
        },

        resetProgressiveDisclosureOverride() {
            this.progressiveDisclosure.userOverride = false;
            this.autoAdjustProgressiveDisclosure();
            this.showFeedback('📊 Reset to automatic adjustment', 'info', 3000);
        },

        setProgressiveDisclosurePreference(preference, value) {
            this.progressiveDisclosure.preferences[preference] = value;
            this.applyProgressiveDisclosurePreferences();
            this.showFeedback(`📊 ${preference} preference updated`, 'info', 3000);
        },

        applyProgressiveDisclosurePreferences() {
            // Apply progressive disclosure preferences
            if (!this.progressiveDisclosure.preferences.showProgressiveIndicator) {
                // Hide progressive disclosure indicator
                const indicator = document.querySelector('.progressive-indicator');
                if (indicator) {
                    indicator.style.display = 'none';
                }
            }
        },

        saveProgressiveDisclosureSettings() {
            const progressiveData = {
                currentLevel: this.progressiveDisclosure.currentLevel,
                autoAdjust: this.progressiveDisclosure.autoAdjust,
                userOverride: this.progressiveDisclosure.userOverride,
                preferences: this.progressiveDisclosure.preferences,
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem('progressive-disclosure-settings', JSON.stringify(progressiveData));
            this.showFeedback('📊 Progressive disclosure settings saved', 'success', 3000);
        },

        loadProgressiveDisclosureSettings() {
            const savedSettings = localStorage.getItem('progressive-disclosure-settings');
            if (savedSettings) {
                try {
                    const progressiveData = JSON.parse(savedSettings);
                    this.progressiveDisclosure.currentLevel = progressiveData.currentLevel || 'enhanced';
                    this.progressiveDisclosure.autoAdjust = progressiveData.autoAdjust !== false;
                    this.progressiveDisclosure.userOverride = progressiveData.userOverride || false;
                    this.progressiveDisclosure.preferences = { ...this.progressiveDisclosure.preferences, ...progressiveData.preferences };
                    this.applyProgressiveDisclosure();
                    this.applyProgressiveDisclosurePreferences();
                } catch (error) {
                    console.error('Failed to load progressive disclosure settings:', error);
                }
            }
        },

        getProgressiveDisclosureInfo() {
            const currentLevel = this.progressiveDisclosure.levels[this.progressiveDisclosure.currentLevel];
            return {
                level: this.progressiveDisclosure.currentLevel,
                name: currentLevel.name,
                description: currentLevel.description,
                maxItems: currentLevel.maxItems,
                autoAdjust: this.progressiveDisclosure.autoAdjust,
                userOverride: this.progressiveDisclosure.userOverride
            };
        },

        // Production monitoring management (Task 7.2)
        initProductionMonitoring() {
            // Check if we're in production
            const isProduction = this.detectProductionEnvironment();
            
            if (isProduction && window.ProductionMonitor) {
                this.productionMonitoring.enabled = true;
                this.productionMonitoring.monitor = new window.ProductionMonitor({
                    endpoint: '/api/metrics',
                    enableWebVitals: true,
                    enableResourceTiming: true,
                    enableErrorTracking: true,
                    enableCustomMetrics: true
                });
                
                // Initialize dashboard if enabled
                if (this.productionMonitoring.preferences.showDashboard && window.PerformanceDashboard) {
                    this.productionMonitoring.dashboard = new window.PerformanceDashboard(
                        this.productionMonitoring.monitor,
                        {
                            enableCharts: this.productionMonitoring.preferences.enableCharts,
                            enableAlerts: this.productionMonitoring.preferences.enableAlerts,
                            updateInterval: this.productionMonitoring.preferences.updateInterval
                        }
                    );
                }
                
                this.showFeedback('📊 Production monitoring initialized', 'success', 3000);
            } else {
                console.log('Production monitoring not available in development');
            }
        },

        detectProductionEnvironment() {
            return window.location.hostname !== 'localhost' && 
                   !window.location.hostname.includes('127.0.0.1') &&
                   !window.location.hostname.includes('dev') &&
                   !window.location.hostname.includes('staging');
        },

        toggleProductionDashboard() {
            if (this.productionMonitoring.dashboard) {
                this.productionMonitoring.dashboard.toggle();
                this.productionMonitoring.preferences.showDashboard = this.productionMonitoring.dashboard.isVisible;
            } else if (this.productionMonitoring.enabled && window.PerformanceDashboard) {
                this.productionMonitoring.dashboard = new window.PerformanceDashboard(
                    this.productionMonitoring.monitor,
                    {
                        enableCharts: this.productionMonitoring.preferences.enableCharts,
                        enableAlerts: this.productionMonitoring.preferences.enableAlerts,
                        updateInterval: this.productionMonitoring.preferences.updateInterval
                    }
                );
                this.productionMonitoring.dashboard.show();
                this.productionMonitoring.preferences.showDashboard = true;
            } else {
                this.showFeedback('⚠️ Production monitoring not available', 'warning', 3000);
            }
        },

        updateProductionMetrics() {
            if (this.productionMonitoring.enabled && this.productionMonitoring.monitor) {
                const summary = this.productionMonitoring.monitor.getMetricsSummary();
                const webVitals = this.productionMonitoring.monitor.getWebVitalsSummary();
                const score = this.productionMonitoring.monitor.getPerformanceScore();
                
                this.productionMonitoring.metrics = {
                    webVitals: webVitals,
                    performanceScore: score,
                    errorCount: summary.errors,
                    sessionDuration: summary.duration,
                    lastUpdate: Date.now()
                };
            }
        },

        getProductionMetrics() {
            return this.productionMonitoring.metrics;
        },

        setProductionMonitoringPreference(preference, value) {
            this.productionMonitoring.preferences[preference] = value;
            
            if (preference === 'showDashboard' && value && this.productionMonitoring.enabled) {
                this.toggleProductionDashboard();
            }
            
            this.showFeedback(`📊 ${preference} preference updated`, 'info', 3000);
        },

        saveProductionMonitoringSettings() {
            const monitoringData = {
                preferences: this.productionMonitoring.preferences,
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem('production-monitoring-settings', JSON.stringify(monitoringData));
            this.showFeedback('📊 Production monitoring settings saved', 'success', 3000);
        },

        loadProductionMonitoringSettings() {
            const savedSettings = localStorage.getItem('production-monitoring-settings');
            if (savedSettings) {
                try {
                    const monitoringData = JSON.parse(savedSettings);
                    this.productionMonitoring.preferences = { 
                        ...this.productionMonitoring.preferences, 
                        ...monitoringData.preferences 
                    };
                } catch (error) {
                    console.error('Failed to load production monitoring settings:', error);
                }
            }
        },

        // Optimization analytics management (Task 7.4)
        initOptimizationAnalytics() {
            // Check if we're in production
            const isProduction = this.detectProductionEnvironment();
            
            if (isProduction && window.OptimizationAnalytics) {
                this.optimizationAnalytics.enabled = true;
                this.optimizationAnalytics.analytics = new window.OptimizationAnalytics({
                    endpoint: '/api/analytics',
                    enableTracking: true,
                    enableRealTimeAnalytics: this.optimizationAnalytics.preferences.enableRealTimeAnalytics,
                    enableUserBehaviorTracking: this.optimizationAnalytics.preferences.enableUserBehaviorTracking,
                    enableOptimizationEffectiveness: this.optimizationAnalytics.preferences.enableOptimizationEffectiveness,
                    enableA_BTesting: this.optimizationAnalytics.preferences.enableA_BTesting
                });
                
                // Initialize dashboard if enabled
                if (this.optimizationAnalytics.preferences.showDashboard && window.AnalyticsDashboard) {
                    this.optimizationAnalytics.dashboard = new window.AnalyticsDashboard(
                        this.optimizationAnalytics.analytics,
                        {
                            enableCharts: true,
                            enableRealTimeUpdates: true,
                            enableExport: true,
                            updateInterval: this.optimizationAnalytics.preferences.updateInterval
                        }
                    );
                }
                
                this.showFeedback('📊 Optimization analytics initialized', 'success', 3000);
            } else {
                console.log('Optimization analytics not available in development');
            }
        },

        toggleOptimizationAnalyticsDashboard() {
            if (this.optimizationAnalytics.dashboard) {
                this.optimizationAnalytics.dashboard.toggle();
                this.optimizationAnalytics.preferences.showDashboard = this.optimizationAnalytics.dashboard.isVisible;
            } else if (this.optimizationAnalytics.enabled && window.AnalyticsDashboard) {
                this.optimizationAnalytics.dashboard = new window.AnalyticsDashboard(
                    this.optimizationAnalytics.analytics,
                    {
                        enableCharts: true,
                        enableRealTimeUpdates: true,
                        enableExport: true,
                        updateInterval: this.optimizationAnalytics.preferences.updateInterval
                    }
                );
                this.optimizationAnalytics.dashboard.show();
                this.optimizationAnalytics.preferences.showDashboard = true;
            } else {
                this.showFeedback('⚠️ Optimization analytics not available', 'warning', 3000);
            }
        },

        updateOptimizationAnalytics() {
            if (this.optimizationAnalytics.enabled && this.optimizationAnalytics.analytics) {
                const summary = this.optimizationAnalytics.analytics.getAnalyticsSummary();
                const effectiveness = this.optimizationAnalytics.analytics.getOptimizationEffectiveness();
                
                this.optimizationAnalytics.metrics = {
                    effectiveness: effectiveness,
                    userEngagement: effectiveness.userEngagement,
                    conversionRate: effectiveness.conversionRate,
                    optimizationImpact: this.calculateOptimizationImpact(effectiveness)
                };
            }
        },

        calculateOptimizationImpact(effectiveness) {
            const impact = {
                connectionSpeed: effectiveness.connectionSpeed,
                performanceImprovement: this.calculatePerformanceImprovement(effectiveness.performance),
                engagementImprovement: this.calculateEngagementImprovement(effectiveness.userEngagement),
                conversionImprovement: this.calculateConversionImprovement(effectiveness.conversionRate),
                overallImpact: 0
            };
            
            // Calculate overall impact score
            impact.overallImpact = (
                impact.performanceImprovement * 0.4 +
                impact.engagementImprovement * 0.3 +
                impact.conversionImprovement * 0.3
            );
            
            return impact;
        },

        calculatePerformanceImprovement(performance) {
            let score = 100;
            
            if (performance.lcp > 2500) score -= 20;
            if (performance.fid > 100) score -= 20;
            if (performance.cls > 0.1) score -= 20;
            if (performance.fcp > 1800) score -= 20;
            
            return Math.max(0, score);
        },

        calculateEngagementImprovement(engagement) {
            let score = 0;
            
            score += Math.min(engagement.maxScrollPercentage, 100);
            score += Math.min(engagement.clickCount * 5, 50);
            score += Math.min(engagement.timeOnPage / 1000 / 60 * 10, 30);
            
            return Math.min(100, score);
        },

        calculateConversionImprovement(conversion) {
            return Math.min(100, conversion.rate * 10); // Scale conversion rate to 0-100
        },

        getOptimizationAnalytics() {
            return this.optimizationAnalytics.metrics;
        },

        setOptimizationAnalyticsPreference(preference, value) {
            this.optimizationAnalytics.preferences[preference] = value;
            
            if (preference === 'showDashboard' && value && this.optimizationAnalytics.enabled) {
                this.toggleOptimizationAnalyticsDashboard();
            }
            
            this.showFeedback(`📊 ${preference} preference updated`, 'info', 3000);
        },

        saveOptimizationAnalyticsSettings() {
            const analyticsData = {
                preferences: this.optimizationAnalytics.preferences,
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem('optimization-analytics-settings', JSON.stringify(analyticsData));
            this.showFeedback('📊 Optimization analytics settings saved', 'success', 3000);
        },

        loadOptimizationAnalyticsSettings() {
            const savedSettings = localStorage.getItem('optimization-analytics-settings');
            if (savedSettings) {
                try {
                    const analyticsData = JSON.parse(savedSettings);
                    this.optimizationAnalytics.preferences = { 
                        ...this.optimizationAnalytics.preferences, 
                        ...analyticsData.preferences 
                    };
                } catch (error) {
                    console.error('Failed to load optimization analytics settings:', error);
                }
            }
        },

        // Help system management (Task 7.6)
        initHelpSystem() {
            if (window.HelpSystem) {
                this.helpSystem.enabled = true;
                this.helpSystem.system = new window.HelpSystem({
                    enableTooltips: this.helpSystem.preferences.showTooltips,
                    enableContextualHelp: this.helpSystem.preferences.enableContextualHelp,
                    enableGuidedTour: this.helpSystem.preferences.enableGuidedTour,
                    enableHelpPanel: this.helpSystem.preferences.enableHelpPanel,
                    enableKeyboardShortcuts: this.helpSystem.preferences.enableKeyboardShortcuts
                });
                
                this.showFeedback('❓ Help system initialized', 'success', 3000);
            } else {
                console.log('Help system not available');
            }
        },

        toggleHelpSystem() {
            if (this.helpSystem.system) {
                this.helpSystem.system.toggle();
            } else {
                this.showFeedback('⚠️ Help system not available', 'warning', 3000);
            }
        },

        showHelpSystem() {
            if (this.helpSystem.system) {
                this.helpSystem.system.show();
            } else {
                this.showFeedback('⚠️ Help system not available', 'warning', 3000);
            }
        },

        hideHelpSystem() {
            if (this.helpSystem.system) {
                this.helpSystem.system.hide();
            }
        },

        startGuidedTour() {
            if (this.helpSystem.system) {
                this.helpSystem.system.startGuidedTour();
            } else {
                this.showFeedback('⚠️ Guided tour not available', 'warning', 3000);
            }
        },

        showTooltips() {
            if (this.helpSystem.system) {
                this.helpSystem.system.showTooltips();
            } else {
                this.showFeedback('⚠️ Tooltips not available', 'warning', 3000);
            }
        },

        setHelpSystemPreference(preference, value) {
            this.helpSystem.preferences[preference] = value;
            
            if (this.helpSystem.system) {
                // Reinitialize help system with new preferences
                this.helpSystem.system = new window.HelpSystem({
                    enableTooltips: this.helpSystem.preferences.showTooltips,
                    enableContextualHelp: this.helpSystem.preferences.enableContextualHelp,
                    enableGuidedTour: this.helpSystem.preferences.enableGuidedTour,
                    enableHelpPanel: this.helpSystem.preferences.enableHelpPanel,
                    enableKeyboardShortcuts: this.helpSystem.preferences.enableKeyboardShortcuts
                });
            }
            
            this.showFeedback(`❓ ${preference} preference updated`, 'info', 3000);
        },

        saveHelpSystemSettings() {
            const helpData = {
                preferences: this.helpSystem.preferences,
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem('help-system-settings', JSON.stringify(helpData));
            this.showFeedback('❓ Help system settings saved', 'success', 3000);
        },

        loadHelpSystemSettings() {
            const savedSettings = localStorage.getItem('help-system-settings');
            if (savedSettings) {
                try {
                    const helpData = JSON.parse(savedSettings);
                    this.helpSystem.preferences = { 
                        ...this.helpSystem.preferences, 
                        ...helpData.preferences 
                    };
                } catch (error) {
                    console.error('Failed to load help system settings:', error);
                }
            }
        },
        
        // Advanced analytics management (AWP Next)
        initAdvancedAnalytics() {
            if (window.AdvancedPerformanceMonitor && window.AdvancedAnalyticsDashboard) {
                this.advancedAnalytics.monitor = new window.AdvancedPerformanceMonitor({
                    enableRealTimeAnalytics: true,
                    enablePredictiveAnalytics: true,
                    enablePerformanceInsights: true,
                    enableUserBehaviorTracking: true,
                    enableResourceOptimization: true,
                    enablePerformanceBudget: true
                });
                
                this.advancedAnalytics.dashboard = new window.AdvancedAnalyticsDashboard(this.advancedAnalytics.monitor);
                
                this.showFeedback('📈 Advanced analytics initialized', 'success', 3000);
            } else {
                console.log('Advanced analytics not available');
            }
        },
        
        toggleAdvancedAnalytics() {
            if (this.advancedAnalytics.dashboard) {
                if (this.advancedAnalytics.enabled) {
                    this.advancedAnalytics.dashboard.hide();
                    this.advancedAnalytics.enabled = false;
                } else {
                    this.advancedAnalytics.dashboard.show();
                    this.advancedAnalytics.enabled = true;
                }
            } else {
                this.initAdvancedAnalytics();
                if (this.advancedAnalytics.dashboard) {
                    this.advancedAnalytics.dashboard.show();
                    this.advancedAnalytics.enabled = true;
                }
            }
        },
        
        getAdvancedAnalyticsData() {
            if (this.advancedAnalytics.monitor) {
                return this.advancedAnalytics.monitor.exportData();
            }
            return null;
        },
        
        // Advanced caching management (AWP Next)
        initAdvancedCaching() {
            if (window.AdvancedCachingSystem) {
                this.advancedCaching.system = new window.AdvancedCachingSystem({
                    enableIntelligentCaching: true,
                    enablePredictiveCaching: true,
                    enableAdaptivePolicies: true,
                    enableCacheOptimization: true,
                    enableCacheAnalytics: true
                });
                
                this.advancedCaching.enabled = true;
                this.showFeedback('🚀 Advanced caching system initialized', 'success', 3000);
            } else {
                console.log('Advanced caching system not available');
            }
        },
        
        getAdvancedCachingStats() {
            if (this.advancedCaching.system) {
                return this.advancedCaching.system.getStats();
            }
            return null;
        },
        
        getAdvancedCachingAnalytics() {
            if (this.advancedCaching.system) {
                return this.advancedCaching.system.getAnalytics();
            }
            return null;
        },
        
        async clearAdvancedCache() {
            if (this.advancedCaching.system) {
                this.advancedCaching.system.clear();
                this.showFeedback('🗑️ Advanced cache cleared', 'success', 3000);
            }
        },
        
        // Automated testing management (AWP Next)
        initAutomatedTesting() {
            if (window.AutomatedTestingFramework) {
                this.automatedTesting.framework = new window.AutomatedTestingFramework({
                    enablePerformanceTesting: true,
                    enableFunctionalityTesting: true,
                    enableRegressionTesting: true,
                    enableAccessibilityTesting: true,
                    enableCrossBrowserTesting: true
                });
                
                this.automatedTesting.enabled = true;
                this.showFeedback('🧪 Automated testing framework initialized', 'success', 3000);
            } else {
                console.log('Automated testing framework not available');
            }
        },
        
        async runAllTests() {
            if (this.automatedTesting.framework) {
                const results = await this.automatedTesting.framework.runAllTests();
                this.automatedTesting.results = results;
                this.showFeedback('🧪 All tests completed', 'success', 3000);
                return results;
            }
            return null;
        },
        
        getTestResults() {
            if (this.automatedTesting.framework) {
                return this.automatedTesting.framework.getTestResults();
            }
            return null;
        },
        
        getTestReport() {
            if (this.automatedTesting.framework) {
                return this.automatedTesting.framework.getTestReport();
            }
            return null;
        },
        
        // Enhanced deployment management (AWP Next)
        initEnhancedDeployment() {
            if (window.EnhancedDeploymentPipeline) {
                this.enhancedDeployment.pipeline = new window.EnhancedDeploymentPipeline({
                    enableAutomatedDeployment: true,
                    enableRollback: true,
                    enableHealthChecks: true,
                    enablePerformanceMonitoring: true,
                    enableErrorTracking: true
                });
                
                this.enhancedDeployment.enabled = true;
                this.showFeedback('🚀 Enhanced deployment pipeline initialized', 'success', 3000);
            } else {
                console.log('Enhanced deployment pipeline not available');
            }
        },
        
        async deployToEnvironment(environment, strategy = 'rolling') {
            if (this.enhancedDeployment.pipeline) {
                const deployment = await this.enhancedDeployment.pipeline.deploy(environment, strategy);
                this.enhancedDeployment.status = deployment;
                this.showFeedback(`🚀 Deployment to ${environment} ${deployment.status}`, deployment.status === 'completed' ? 'success' : 'error', 5000);
                return deployment;
            }
            return null;
        },
        
        getDeploymentStatus() {
            if (this.enhancedDeployment.pipeline) {
                return this.enhancedDeployment.pipeline.getDeploymentStatus();
            }
            return null;
        },
        
        getDeploymentHistory() {
            if (this.enhancedDeployment.pipeline) {
                return this.enhancedDeployment.pipeline.getDeploymentHistory();
            }
            return null;
        },
        
        async runHealthCheck(environment) {
            if (this.enhancedDeployment.pipeline) {
                const health = await this.enhancedDeployment.pipeline.runHealthCheck(environment);
                this.showFeedback(`🏥 Health check for ${environment}: ${health.status}`, health.status === 'healthy' ? 'success' : 'error', 3000);
                return health;
            }
            return null;
        },
        
        async runPerformanceTest() {
            if (this.enhancedDeployment.pipeline) {
                const results = await this.enhancedDeployment.pipeline.runPerformanceTest();
                this.showFeedback('📊 Performance test completed', 'success', 3000);
                return results;
            }
            return null;
        },
        
        // Mobile enhancement methods
        initMobileFeatures() {
            // Detect mobile device
            this.isMobile = this.detectMobileDevice();
            
            // Setup touch events
            this.setupTouchEvents();
            
            // Setup pull-to-refresh
            this.setupPullToRefresh();
            
            // Setup mobile navigation
            this.setupMobileNavigation();
            
            console.log('Mobile features initialized:', this.isMobile);
        },
        
        detectMobileDevice() {
            return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
                   window.innerWidth <= 768;
        },
        
        setupTouchEvents() {
            if (!this.isMobile) return;
            
            // Add touch event listeners for better mobile interaction
            document.addEventListener('touchstart', (e) => {
                this.touchStartY = e.touches[0].clientY;
                this.touchStartX = e.touches[0].clientX;
            }, { passive: true });
            
            document.addEventListener('touchend', (e) => {
                const touchEndY = e.changedTouches[0].clientY;
                const touchEndX = e.changedTouches[0].clientX;
                const deltaY = touchEndY - this.touchStartY;
                const deltaX = touchEndX - this.touchStartX;
                
                // Handle swipe gestures
                if (Math.abs(deltaX) > Math.abs(deltaY)) {
                    if (deltaX > 50) {
                        this.handleSwipeRight();
                    } else if (deltaX < -50) {
                        this.handleSwipeLeft();
                    }
                }
            }, { passive: true });
        },
        
        setupPullToRefresh() {
            if (!this.isMobile) return;
            
            let startY = 0;
            let currentY = 0;
            let isPulling = false;
            
            document.addEventListener('touchstart', (e) => {
                if (window.scrollY === 0) {
                    startY = e.touches[0].clientY;
                    isPulling = true;
                }
            }, { passive: true });
            
            document.addEventListener('touchmove', (e) => {
                if (!isPulling) return;
                
                currentY = e.touches[0].clientY;
                const pullDistance = currentY - startY;
                
                if (pullDistance > 100) {
                    this.showPullToRefresh = true;
                }
            }, { passive: true });
            
            document.addEventListener('touchend', () => {
                if (isPulling && this.showPullToRefresh) {
                    this.handlePullToRefresh();
                }
                isPulling = false;
                this.showPullToRefresh = false;
            }, { passive: true });
        },
        
        setupMobileNavigation() {
            // Mobile navigation is handled by Alpine.js in the HTML
        },
        
        toggleMobileMenu() {
            this.mobileMenuOpen = !this.mobileMenuOpen;
            this.showFeedback(
                this.mobileMenuOpen ? '📱 Mobile menu opened' : '📱 Mobile menu closed', 
                'info', 
                2000
            );
        },
        
        setCurrentSection(section) {
            this.currentSection = section;
            this.showFeedback(`📱 Switched to ${section} section`, 'info', 1500);
        },
        
        handleSwipeLeft() {
            this.showFeedback('👈 Swiped left', 'info', 1000);
        },
        
        handleSwipeRight() {
            this.showFeedback('👉 Swiped right', 'info', 1000);
        },
        
        handlePullToRefresh() {
            this.isLoading = true;
            this.showFeedback('🔄 Refreshing...', 'info', 2000);
            
            // Simulate refresh
            setTimeout(() => {
                this.isLoading = false;
                this.showFeedback('✅ Refreshed successfully!', 'success', 2000);
                // Reload the page or refresh data
                window.location.reload();
            }, 1500);
        },

        // Tool Methods for new grid items
        
        // Speed Simulator methods
        validateOptimizations() {
            console.log('Validating optimizations...');
            this.showFeedback('Validating optimizations...', 'info');
            // Implementation would go here
        },
        
        measurePerformance() {
            console.log('Measuring performance...');
            this.showFeedback('Measuring performance...', 'info');
            // Implementation would go here
        },
        
        checkOptimizationScore() {
            console.log('Checking optimization score...');
            this.showFeedback('Optimization score: ' + this.getOptimizationEffectivenessScore() + '/100', 'success');
            // Implementation would go here
        },
        
        generateReport() {
            console.log('Generating report...');
            this.showFeedback('Generating optimization report...', 'info');
            // Implementation would go here
        },
        
        // Network Tester methods
        testLatency() {
            console.log('Testing latency...');
            this.showFeedback('Testing network latency...', 'info');
            this.performPingTest();
        },
        
        testBandwidth() {
            console.log('Testing bandwidth...');
            this.showFeedback('Testing network bandwidth...', 'info');
            this.runSpeedTest();
        },
        
        testStability() {
            console.log('Testing network stability...');
            this.showFeedback('Testing network stability...', 'info');
            // Implementation would go here
        },
        
        runFullNetworkTest() {
            console.log('Running full network test...');
            this.showFeedback('Running comprehensive network test...', 'info');
            this.runSpeedTest();
            setTimeout(() => this.performPingTest(), 1000);
        },
        
        // Mobile Device Tester methods
        detectMobileDeviceInfo() {
            console.log('Detecting mobile device...');
            const isMobile = this.detectMobileDevice();
            this.showFeedback(`Mobile device detected: ${isMobile ? 'Yes' : 'No'}`, 'info');
        },
        
        testTouchInterface() {
            console.log('Testing touch interface...');
            this.showFeedback('Testing touch interface capabilities...', 'info');
            // Implementation would go here
        },
        
        testMobilePerformance() {
            console.log('Testing mobile performance...');
            this.showFeedback('Testing mobile performance...', 'info');
            // Implementation would go here
        },
        
        validateResponsiveDesign() {
            console.log('Validating responsive design...');
            this.showFeedback('Validating responsive design...', 'info');
            // Implementation would go here
        },

        // Browser Compatibility methods
        testBrowserCompatibility() {
            console.log('Testing browser compatibility...');
            this.showFeedback('Running browser compatibility tests...', 'info');
            
            // Get browser info
            const browserInfo = this.detectBrowserInfo();
            const compatibilityScore = this.calculateCompatibilityScore();
            
            this.showFeedback(`Browser: ${browserInfo.name} ${browserInfo.version} | Compatibility: ${compatibilityScore}%`, 'success');
        },
        
        checkWebAPIs() {
            console.log('Checking Web APIs...');
            this.showFeedback('Checking Web API support...', 'info');
            
            const webAPIs = {
                'Service Worker': 'serviceWorker' in navigator,
                'Fetch API': 'fetch' in window,
                'Web Workers': typeof Worker !== 'undefined',
                'Local Storage': typeof Storage !== 'undefined',
                'Performance API': 'performance' in window,
                'Intersection Observer': 'IntersectionObserver' in window
            };
            
            const supported = Object.entries(webAPIs).filter(([_, supported]) => supported).length;
            const total = Object.keys(webAPIs).length;
            const score = Math.round((supported / total) * 100);
            
            this.showFeedback(`Web APIs: ${supported}/${total} supported (${score}%)`, 'success');
        },
        
        checkCSSFeatures() {
            console.log('Checking CSS features...');
            this.showFeedback('Checking CSS feature support...', 'info');
            
            const cssFeatures = {
                'CSS Grid': CSS.supports('display', 'grid'),
                'CSS Flexbox': CSS.supports('display', 'flex'),
                'CSS Custom Properties': CSS.supports('color', 'var(--test)'),
                'CSS Backdrop Filter': CSS.supports('backdrop-filter', 'blur(10px)'),
                'CSS Transforms': CSS.supports('transform', 'translateX(10px)'),
                'CSS Animations': CSS.supports('animation', 'test 1s ease')
            };
            
            const supported = Object.entries(cssFeatures).filter(([_, supported]) => supported).length;
            const total = Object.keys(cssFeatures).length;
            const score = Math.round((supported / total) * 100);
            
            this.showFeedback(`CSS Features: ${supported}/${total} supported (${score}%)`, 'success');
        },
        
        exportCompatibilityResults() {
            console.log('Exporting compatibility results...');
            this.showFeedback('Exporting browser compatibility results...', 'info');
            
            const results = {
                timestamp: new Date().toISOString(),
                browser: this.detectBrowserInfo(),
                compatibility: this.calculateCompatibilityScore(),
                userAgent: navigator.userAgent,
                url: window.location.href
            };
            
            const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `browser-compatibility-${Date.now()}.json`;
            a.click();
            URL.revokeObjectURL(url);
            
            this.showFeedback('Compatibility results exported successfully!', 'success');
        },
        
        // Helper methods for browser compatibility
        detectBrowserInfo() {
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
        },
        
        calculateCompatibilityScore() {
            const features = {
                'Service Worker': 'serviceWorker' in navigator,
                'Fetch API': 'fetch' in window,
                'Web Workers': typeof Worker !== 'undefined',
                'Local Storage': typeof Storage !== 'undefined',
                'Performance API': 'performance' in window,
                'Intersection Observer': 'IntersectionObserver' in window,
                'CSS Grid': CSS.supports('display', 'grid'),
                'CSS Flexbox': CSS.supports('display', 'flex'),
                'CSS Custom Properties': CSS.supports('color', 'var(--test)'),
                'CSS Backdrop Filter': CSS.supports('backdrop-filter', 'blur(10px)')
            };
            
            const supported = Object.values(features).filter(Boolean).length;
            const total = Object.keys(features).length;
            
            return Math.round((supported / total) * 100);
        }
    }
}

// Make app function available globally for Alpine.js
window.app = app;

// Export for module systems if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { app };
}
