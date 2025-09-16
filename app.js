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

        // Optimization levels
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
            this.detectConnectionSpeed();
            this.setupSpeedMonitoring();
            
            // Alpine.js specific initialization
            this.$nextTick(() => {
                console.log('Alpine.js DOM ready');
                this.updateDisplay();
            });
        },

        // Detect connection speed using multiple methods
        async detectConnectionSpeed() {
            try {
                // Method 1: Use Navigator Connection API if available
                if (navigator.connection) {
                    const connection = navigator.connection;
                    this.updateConnectionInfo(connection.effectiveType, connection.downlink);
                    return;
                }

                // Method 2: Custom speed test
                await this.performSpeedTest();
            } catch (error) {
                console.error('Speed detection failed:', error);
                this.setFallbackConnection();
            }
        },

        // Perform custom speed test
        async performSpeedTest() {
            const startTime = performance.now();
            
            try {
                const response = await fetch(this.speedTestConfig.testUrl, {
                    method: 'GET',
                    cache: 'no-cache'
                });
                
                if (response.ok) {
                    const endTime = performance.now();
                    const duration = endTime - startTime;
                    const speed = this.calculateSpeed(duration);
                    this.updateConnectionInfo('custom', speed);
                } else {
                    throw new Error('Speed test failed');
                }
            } catch (error) {
                console.error('Speed test error:', error);
                this.setFallbackConnection();
            }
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
                    this.detectConnectionSpeed();
                });
            }

            // Periodic speed check (every 30 seconds)
            setInterval(() => {
                this.detectConnectionSpeed();
            }, 30000);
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
