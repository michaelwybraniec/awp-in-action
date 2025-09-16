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
        lightweightMode: false,

        // Speed detection configuration
        speedTestConfig: {
            testUrl: 'data:text/plain;base64,' + btoa('0'.repeat(1024)), // 1KB test data
            timeout: 5000,
            retries: 3
        },

        // Web Worker for speed testing
        speedWorker: null,
        workerSupported: false,
        speedTestRunning: false,
        currentLevel: 'unknown',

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

        // Disable heavy features
        disableHeavyFeatures() {
            // Remove advanced UI components
            const advancedUI = document.getElementById('advanced-ui');
            if (advancedUI) advancedUI.remove();
            
            // Remove social features
            const socialSharing = document.getElementById('social-sharing');
            if (socialSharing) socialSharing.remove();
            
            // Remove video features
            const videoPlayer = document.getElementById('video-player');
            if (videoPlayer) videoPlayer.remove();
            
            // Disable analytics
            const analyticsScripts = document.querySelectorAll('script[src*="googletagmanager"]');
            analyticsScripts.forEach(script => script.remove());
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

        // Get feature configuration based on connection speed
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
                    enableAdvancedFeatures: true,
                    enableAnalytics: true,
                    enableSocialFeatures: false,
                    enableVideoFeatures: false,
                    enableRealTimeFeatures: false
                },
                fast: {
                    enableAdvancedFeatures: true,
                    enableAnalytics: true,
                    enableSocialFeatures: true,
                    enableVideoFeatures: true,
                    enableRealTimeFeatures: true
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

        // Load social features
        loadSocialFeatures() {
            console.log('Loading social features...');
            
            // Load social sharing buttons
            this.loadSocialSharing();
            
            // Load social login
            this.loadSocialLogin();
        },

        // Load video features
        loadVideoFeatures() {
            console.log('Loading video features...');
            
            // Load video player
            this.loadVideoPlayer();
            
            // Load video streaming
            this.loadVideoStreaming();
        },

        // Load advanced UI components
        loadAdvancedUI() {
            // Add advanced UI elements
            const advancedUI = document.createElement('div');
            advancedUI.id = 'advanced-ui';
            advancedUI.innerHTML = `
                <div class="advanced-panel">
                    <h3>Advanced Features</h3>
                    <p>These features are only loaded on fast connections.</p>
                </div>
            `;
            document.body.appendChild(advancedUI);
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

        // Load social sharing
        loadSocialSharing() {
            const socialSharing = document.createElement('div');
            socialSharing.id = 'social-sharing';
            socialSharing.innerHTML = `
                <div class="social-buttons">
                    <button class="share-twitter">Share on Twitter</button>
                    <button class="share-facebook">Share on Facebook</button>
                </div>
            `;
            document.body.appendChild(socialSharing);
        },

        // Load social login
        loadSocialLogin() {
            const socialLogin = document.createElement('div');
            socialLogin.id = 'social-login';
            socialLogin.innerHTML = `
                <div class="login-buttons">
                    <button class="login-google">Login with Google</button>
                    <button class="login-facebook">Login with Facebook</button>
                </div>
            `;
            document.body.appendChild(socialLogin);
        },

        // Load video player
        loadVideoPlayer() {
            const videoPlayer = document.createElement('div');
            videoPlayer.id = 'video-player';
            videoPlayer.innerHTML = `
                <div class="video-container">
                    <video controls>
                        <source src="sample-video.mp4" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                </div>
            `;
            document.body.appendChild(videoPlayer);
        },

        // Load video streaming
        loadVideoStreaming() {
            // Add video streaming capabilities
            document.body.classList.add('video-streaming-enabled');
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
        }
    }
}

// Export for module systems if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { app };
}
