// Performance Monitoring and Metrics System
// Comprehensive performance tracking and analysis

class PerformanceMonitor {
    constructor() {
        this.metrics = {
            coreWebVitals: {
                lcp: null, // Largest Contentful Paint
                fid: null, // First Input Delay
                cls: null, // Cumulative Layout Shift
                fcp: null, // First Contentful Paint
                ttfb: null // Time to First Byte
            },
            resourceMetrics: {
                totalResources: 0,
                totalSize: 0,
                loadTime: 0,
                cacheHitRate: 0,
                errorRate: 0
            },
            userExperience: {
                interactionTime: 0,
                scrollPerformance: 0,
                animationFrameRate: 0,
                memoryUsage: 0
            },
            connectionMetrics: {
                speed: 0,
                latency: 0,
                optimizationLevel: 'unknown',
                adaptationTime: 0
            }
        };
        
        this.observers = [];
        this.isMonitoring = false;
        this.startTime = performance.now();
        
        this.init();
    }
    
    init() {
        this.setupCoreWebVitals();
        this.setupResourceMonitoring();
        this.setupUserExperienceMonitoring();
        this.setupConnectionMonitoring();
        this.createPerformanceDashboard();
        this.startMonitoring();
        
        console.log('Performance Monitor initialized');
    }
    
    // Setup Core Web Vitals monitoring
    setupCoreWebVitals() {
        // Largest Contentful Paint (LCP)
        if ('PerformanceObserver' in window) {
            try {
                const lcpObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    const lastEntry = entries[entries.length - 1];
                    this.metrics.coreWebVitals.lcp = lastEntry.startTime;
                    this.updateDashboard();
                });
                lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
                this.observers.push(lcpObserver);
            } catch (e) {
                console.log('LCP monitoring not supported');
            }
            
            // First Input Delay (FID)
            try {
                const fidObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        this.metrics.coreWebVitals.fid = entry.processingStart - entry.startTime;
                        this.updateDashboard();
                    });
                });
                fidObserver.observe({ entryTypes: ['first-input'] });
                this.observers.push(fidObserver);
            } catch (e) {
                console.log('FID monitoring not supported');
            }
            
            // Cumulative Layout Shift (CLS)
            try {
                let clsValue = 0;
                const clsObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        if (!entry.hadRecentInput) {
                            clsValue += entry.value;
                        }
                    });
                    this.metrics.coreWebVitals.cls = clsValue;
                    this.updateDashboard();
                });
                clsObserver.observe({ entryTypes: ['layout-shift'] });
                this.observers.push(clsObserver);
            } catch (e) {
                console.log('CLS monitoring not supported');
            }
            
            // First Contentful Paint (FCP)
            try {
                const fcpObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    entries.forEach(entry => {
                        if (entry.name === 'first-contentful-paint') {
                            this.metrics.coreWebVitals.fcp = entry.startTime;
                            this.updateDashboard();
                        }
                    });
                });
                fcpObserver.observe({ entryTypes: ['paint'] });
                this.observers.push(fcpObserver);
            } catch (e) {
                console.log('FCP monitoring not supported');
            }
        }
        
        // Time to First Byte (TTFB)
        window.addEventListener('load', () => {
            const navigationEntry = performance.getEntriesByType('navigation')[0];
            if (navigationEntry) {
                this.metrics.coreWebVitals.ttfb = navigationEntry.responseStart - navigationEntry.requestStart;
                this.updateDashboard();
            }
        });
    }
    
    // Setup resource performance monitoring
    setupResourceMonitoring() {
        if ('PerformanceObserver' in window) {
            const resourceObserver = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    this.metrics.resourceMetrics.totalResources++;
                    
                    if (entry.transferSize) {
                        this.metrics.resourceMetrics.totalSize += entry.transferSize;
                    }
                    
                    // Check cache efficiency
                    if (entry.transferSize === 0 && entry.decodedBodySize > 0) {
                        this.metrics.resourceMetrics.cacheHitRate = 
                            (this.metrics.resourceMetrics.cacheHitRate * (this.metrics.resourceMetrics.totalResources - 1) + 1) / 
                            this.metrics.resourceMetrics.totalResources;
                    }
                    
                    // Check for errors
                    if (entry.name.includes('error') || entry.duration === 0) {
                        this.metrics.resourceMetrics.errorRate = 
                            (this.metrics.resourceMetrics.errorRate * (this.metrics.resourceMetrics.totalResources - 1) + 1) / 
                            this.metrics.resourceMetrics.totalResources;
                    }
                });
                
                this.updateDashboard();
            });
            
            resourceObserver.observe({ entryTypes: ['resource'] });
            this.observers.push(resourceObserver);
        }
        
        // Monitor page load time
        window.addEventListener('load', () => {
            this.metrics.resourceMetrics.loadTime = performance.now() - this.startTime;
            this.updateDashboard();
        });
    }
    
    // Setup user experience monitoring
    setupUserExperienceMonitoring() {
        // Monitor interaction times
        let interactionStart = 0;
        document.addEventListener('mousedown', () => {
            interactionStart = performance.now();
        });
        
        document.addEventListener('mouseup', () => {
            if (interactionStart > 0) {
                this.metrics.userExperience.interactionTime = performance.now() - interactionStart;
                this.updateDashboard();
            }
        });
        
        // Monitor scroll performance
        let scrollStart = 0;
        let frameCount = 0;
        
        const measureScrollPerformance = () => {
            if (scrollStart > 0) {
                frameCount++;
                if (frameCount >= 10) { // Measure over 10 frames
                    this.metrics.userExperience.scrollPerformance = (performance.now() - scrollStart) / frameCount;
                    this.updateDashboard();
                    scrollStart = 0;
                    frameCount = 0;
                }
            }
            requestAnimationFrame(measureScrollPerformance);
        };
        
        window.addEventListener('scroll', () => {
            if (scrollStart === 0) {
                scrollStart = performance.now();
                frameCount = 0;
            }
        });
        
        measureScrollPerformance();
        
        // Monitor memory usage
        if ('memory' in performance) {
            setInterval(() => {
                this.metrics.userExperience.memoryUsage = performance.memory.usedJSHeapSize;
                this.updateDashboard();
            }, 5000);
        }
        
        // Monitor animation frame rate
        let lastFrameTime = 0;
        let frameRate = 0;
        
        const measureFrameRate = (currentTime) => {
            if (lastFrameTime > 0) {
                frameRate = 1000 / (currentTime - lastFrameTime);
                this.metrics.userExperience.animationFrameRate = frameRate;
                this.updateDashboard();
            }
            lastFrameTime = currentTime;
            requestAnimationFrame(measureFrameRate);
        };
        
        requestAnimationFrame(measureFrameRate);
    }
    
    // Setup connection monitoring
    setupConnectionMonitoring() {
        // Monitor connection speed changes
        if ('connection' in navigator) {
            const updateConnectionMetrics = () => {
                const connection = navigator.connection;
                this.metrics.connectionMetrics.speed = connection.downlink || 0;
                this.metrics.connectionMetrics.latency = connection.rtt || 0;
                this.updateDashboard();
            };
            
            updateConnectionMetrics();
            navigator.connection.addEventListener('change', updateConnectionMetrics);
        }
        
        // Monitor optimization level changes
        if (window.Alpine && window.Alpine.store) {
            // Listen for optimization level changes
            setInterval(() => {
                if (window.Alpine.store('app')) {
                    const app = window.Alpine.store('app');
                    if (app.optimizationLevel) {
                        this.metrics.connectionMetrics.optimizationLevel = app.optimizationLevel;
                        this.updateDashboard();
                    }
                }
            }, 1000);
        }
    }
    
    // Create performance dashboard
    createPerformanceDashboard() {
        const dashboard = document.createElement('div');
        dashboard.id = 'performance-dashboard';
        dashboard.className = 'fixed bottom-4 right-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-50 max-w-sm';
        dashboard.innerHTML = `
            <div class="mb-4">
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Performance Monitor</h3>
                <div class="flex items-center space-x-2 mb-3">
                    <input type="checkbox" id="monitoring-toggle" class="rounded" checked>
                    <label for="monitoring-toggle" class="text-sm text-gray-700">Enable Monitoring</label>
                </div>
            </div>
            
            <div class="space-y-3">
                <!-- Core Web Vitals -->
                <div class="border-b pb-3">
                    <h4 class="text-sm font-semibold text-gray-800 mb-2">Core Web Vitals</h4>
                    <div class="text-xs space-y-1">
                        <div class="flex justify-between">
                            <span>LCP:</span>
                            <span id="lcp-value" class="font-mono">--</span>
                        </div>
                        <div class="flex justify-between">
                            <span>FID:</span>
                            <span id="fid-value" class="font-mono">--</span>
                        </div>
                        <div class="flex justify-between">
                            <span>CLS:</span>
                            <span id="cls-value" class="font-mono">--</span>
                        </div>
                        <div class="flex justify-between">
                            <span>FCP:</span>
                            <span id="fcp-value" class="font-mono">--</span>
                        </div>
                        <div class="flex justify-between">
                            <span>TTFB:</span>
                            <span id="ttfb-value" class="font-mono">--</span>
                        </div>
                    </div>
                </div>
                
                <!-- Resource Metrics -->
                <div class="border-b pb-3">
                    <h4 class="text-sm font-semibold text-gray-800 mb-2">Resources</h4>
                    <div class="text-xs space-y-1">
                        <div class="flex justify-between">
                            <span>Count:</span>
                            <span id="resource-count" class="font-mono">0</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Size:</span>
                            <span id="resource-size" class="font-mono">0KB</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Load Time:</span>
                            <span id="load-time" class="font-mono">0ms</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Cache Hit:</span>
                            <span id="cache-hit" class="font-mono">0%</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Error Rate:</span>
                            <span id="error-rate" class="font-mono">0%</span>
                        </div>
                    </div>
                </div>
                
                <!-- User Experience -->
                <div class="border-b pb-3">
                    <h4 class="text-sm font-semibold text-gray-800 mb-2">User Experience</h4>
                    <div class="text-xs space-y-1">
                        <div class="flex justify-between">
                            <span>Interaction:</span>
                            <span id="interaction-time" class="font-mono">0ms</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Scroll:</span>
                            <span id="scroll-performance" class="font-mono">0ms</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Frame Rate:</span>
                            <span id="frame-rate" class="font-mono">0fps</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Memory:</span>
                            <span id="memory-usage" class="font-mono">0MB</span>
                        </div>
                    </div>
                </div>
                
                <!-- Connection -->
                <div>
                    <h4 class="text-sm font-semibold text-gray-800 mb-2">Connection</h4>
                    <div class="text-xs space-y-1">
                        <div class="flex justify-between">
                            <span>Speed:</span>
                            <span id="connection-speed" class="font-mono">0Mbps</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Latency:</span>
                            <span id="connection-latency" class="font-mono">0ms</span>
                        </div>
                        <div class="flex justify-between">
                            <span>Optimization:</span>
                            <span id="optimization-level" class="font-mono">--</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="mt-4 flex space-x-2">
                <button id="export-metrics" class="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded text-xs">
                    Export
                </button>
                <button id="reset-metrics" class="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-3 rounded text-xs">
                    Reset
                </button>
            </div>
        `;
        
        document.body.appendChild(dashboard);
        this.setupDashboardEvents();
    }
    
    // Setup dashboard event handlers
    setupDashboardEvents() {
        const toggle = document.getElementById('monitoring-toggle');
        const exportBtn = document.getElementById('export-metrics');
        const resetBtn = document.getElementById('reset-metrics');
        
        toggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                this.startMonitoring();
            } else {
                this.stopMonitoring();
            }
        });
        
        exportBtn.addEventListener('click', () => {
            this.exportMetrics();
        });
        
        resetBtn.addEventListener('click', () => {
            this.resetMetrics();
        });
    }
    
    // Start monitoring
    startMonitoring() {
        this.isMonitoring = true;
        console.log('Performance monitoring started');
    }
    
    // Stop monitoring
    stopMonitoring() {
        this.isMonitoring = false;
        console.log('Performance monitoring stopped');
    }
    
    // Update dashboard display
    updateDashboard() {
        if (!this.isMonitoring) return;
        
        // Core Web Vitals
        document.getElementById('lcp-value').textContent = this.formatMetric(this.metrics.coreWebVitals.lcp, 'ms');
        document.getElementById('fid-value').textContent = this.formatMetric(this.metrics.coreWebVitals.fid, 'ms');
        document.getElementById('cls-value').textContent = this.formatMetric(this.metrics.coreWebVitals.cls, '');
        document.getElementById('fcp-value').textContent = this.formatMetric(this.metrics.coreWebVitals.fcp, 'ms');
        document.getElementById('ttfb-value').textContent = this.formatMetric(this.metrics.coreWebVitals.ttfb, 'ms');
        
        // Resource Metrics
        document.getElementById('resource-count').textContent = this.metrics.resourceMetrics.totalResources;
        document.getElementById('resource-size').textContent = this.formatBytes(this.metrics.resourceMetrics.totalSize);
        document.getElementById('load-time').textContent = this.formatMetric(this.metrics.resourceMetrics.loadTime, 'ms');
        document.getElementById('cache-hit').textContent = this.formatPercentage(this.metrics.resourceMetrics.cacheHitRate);
        document.getElementById('error-rate').textContent = this.formatPercentage(this.metrics.resourceMetrics.errorRate);
        
        // User Experience
        document.getElementById('interaction-time').textContent = this.formatMetric(this.metrics.userExperience.interactionTime, 'ms');
        document.getElementById('scroll-performance').textContent = this.formatMetric(this.metrics.userExperience.scrollPerformance, 'ms');
        document.getElementById('frame-rate').textContent = this.formatMetric(this.metrics.userExperience.animationFrameRate, 'fps');
        document.getElementById('memory-usage').textContent = this.formatBytes(this.metrics.userExperience.memoryUsage);
        
        // Connection
        document.getElementById('connection-speed').textContent = this.formatMetric(this.metrics.connectionMetrics.speed, 'Mbps');
        document.getElementById('connection-latency').textContent = this.formatMetric(this.metrics.connectionMetrics.latency, 'ms');
        document.getElementById('optimization-level').textContent = this.metrics.connectionMetrics.optimizationLevel;
    }
    
    // Format metric values
    formatMetric(value, unit) {
        if (value === null || value === undefined) return '--';
        if (unit === 'ms') return `${Math.round(value)}ms`;
        if (unit === 'fps') return `${Math.round(value)}fps`;
        if (unit === 'Mbps') return `${value.toFixed(1)}Mbps`;
        if (unit === '') return value.toFixed(3);
        return `${Math.round(value)}${unit}`;
    }
    
    // Format bytes
    formatBytes(bytes) {
        if (bytes === 0) return '0B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + sizes[i];
    }
    
    // Format percentage
    formatPercentage(value) {
        return `${Math.round(value * 100)}%`;
    }
    
    // Export metrics
    exportMetrics() {
        const exportData = {
            timestamp: new Date().toISOString(),
            metrics: this.metrics,
            userAgent: navigator.userAgent,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight
            },
            url: window.location.href
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `performance-metrics-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        console.log('Performance metrics exported:', exportData);
    }
    
    // Reset metrics
    resetMetrics() {
        this.metrics = {
            coreWebVitals: {
                lcp: null,
                fid: null,
                cls: null,
                fcp: null,
                ttfb: null
            },
            resourceMetrics: {
                totalResources: 0,
                totalSize: 0,
                loadTime: 0,
                cacheHitRate: 0,
                errorRate: 0
            },
            userExperience: {
                interactionTime: 0,
                scrollPerformance: 0,
                animationFrameRate: 0,
                memoryUsage: 0
            },
            connectionMetrics: {
                speed: 0,
                latency: 0,
                optimizationLevel: 'unknown',
                adaptationTime: 0
            }
        };
        
        this.startTime = performance.now();
        this.updateDashboard();
        console.log('Performance metrics reset');
    }
    
    // Get current metrics
    getMetrics() {
        return this.metrics;
    }
    
    // Cleanup observers
    cleanup() {
        this.observers.forEach(observer => observer.disconnect());
        this.observers = [];
    }
}

// Initialize performance monitor when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.performanceMonitor = new PerformanceMonitor();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceMonitor;
}
