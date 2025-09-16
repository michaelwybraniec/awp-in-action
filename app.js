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
        mobileMenuOpen: false,

        // Speed detection configuration
        speedTestConfig: {
            testUrl: 'data:text/plain;base64,' + btoa('0'.repeat(1024)), // 1KB test data
            timeout: 5000,
            retries: 3
        },

        // Web Worker for speed testing
        speedWorker: null,
        workerSupported: false,

        // Enhanced speed classification system
        speedClassification: {
            slow: {
                name: 'Slow',
                threshold: { min: 0, max: 0.5 },
                maxImageQuality: 0.5,
                enableAnimations: false,
                enableEffects: false,
                lazyLoadThreshold: 0.1,
                preloadResources: false,
                compressionLevel: 'high'
            },
            medium: {
                name: 'Medium',
                threshold: { min: 0.5, max: 1.5 },
                maxImageQuality: 0.75,
                enableAnimations: true,
                enableEffects: false,
                lazyLoadThreshold: 0.3,
                preloadResources: true,
                compressionLevel: 'medium'
            },
            fast: {
                name: 'Fast',
                threshold: { min: 1.5, max: Infinity },
                maxImageQuality: 1.0,
                enableAnimations: true,
                enableEffects: true,
                lazyLoadThreshold: 0.5,
                preloadResources: true,
                compressionLevel: 'low'
            },
            unknown: {
                name: 'Unknown',
                threshold: { min: 0, max: Infinity },
                maxImageQuality: 0.75,
                enableAnimations: true,
                enableEffects: false,
                lazyLoadThreshold: 0.3,
                preloadResources: false,
                compressionLevel: 'medium'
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
            this.initializeSpeedWorker();
            this.detectConnectionSpeed();
            this.setupSpeedMonitoring();
            
            // Alpine.js specific initialization
            this.$nextTick(() => {
                console.log('Alpine.js DOM ready');
                this.updateDisplay();
            });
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

        // Detect connection speed using multiple methods
        async detectConnectionSpeed() {
            try {
                // Method 1: Use Navigator Connection API if available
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

                // Method 2: Custom speed test
                console.log('Navigator Connection API not available, using custom speed test');
                await this.performSpeedTest();
            } catch (error) {
                console.error('Speed detection failed:', error);
                this.setFallbackConnection();
            }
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
            const config = this.optimizationLevels[level];
            
            // Update document class for CSS optimizations
            document.body.className = document.body.className.replace(/optimization-\w+/g, '');
            document.body.classList.add(`optimization-${level}`);
            
            // Apply image quality settings
            this.optimizeImages(config.maxImageQuality);
            
            // Toggle animations
            this.toggleAnimations(config.enableAnimations);
            
            // Toggle effects
            this.toggleEffects(config.enableEffects);
            
            console.log(`Applied ${level} optimizations:`, config);
        },

        // Optimize images based on connection speed
        optimizeImages(quality) {
            const images = document.querySelectorAll('img');
            images.forEach(img => {
                if (img.dataset.originalSrc) {
                    // If we have a data attribute with original source, we could swap it
                    // For now, we'll just add a class for CSS to handle
                    img.style.opacity = quality;
                }
            });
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
            // Force Alpine.js to re-evaluate reactive properties
            this.$forceUpdate();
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
        }
    }
}

// Export for module systems if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { app };
}
