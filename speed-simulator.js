// Speed Simulation Tools for Testing
// Comprehensive network condition simulation and performance monitoring

class SpeedSimulator {
    constructor() {
        this.isSimulating = false;
        this.currentSimulation = null;
        this.performanceMetrics = {
            loadTime: 0,
            resourceCount: 0,
            totalSize: 0,
            cacheHitRate: 0,
            errorRate: 0
        };
        
        // Network profiles for simulation
        this.networkProfiles = {
            '2g': {
                downloadSpeed: 50, // Kbps
                uploadSpeed: 20,
                latency: 300, // ms
                packetLoss: 0.02, // 2%
                description: '2G - Very Slow'
            },
            '3g': {
                downloadSpeed: 200, // Kbps
                uploadSpeed: 100,
                latency: 150, // ms
                packetLoss: 0.01, // 1%
                description: '3G - Slow'
            },
            '3g-plus': {
                downloadSpeed: 500, // Kbps
                uploadSpeed: 250,
                latency: 100, // ms
                packetLoss: 0.005, // 0.5%
                description: '3G+ - Medium'
            },
            '4g': {
                downloadSpeed: 2000, // Kbps
                uploadSpeed: 1000,
                latency: 50, // ms
                packetLoss: 0.001, // 0.1%
                description: '4G - Fast'
            },
            '5g': {
                downloadSpeed: 10000, // Kbps
                uploadSpeed: 5000,
                latency: 10, // ms
                packetLoss: 0.0001, // 0.01%
                description: '5G - Very Fast'
            },
            'offline': {
                downloadSpeed: 0,
                uploadSpeed: 0,
                latency: 0,
                packetLoss: 1.0, // 100%
                description: 'Offline'
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupNetworkInterception();
        this.setupPerformanceMonitoring();
        this.createSimulationUI();
        console.log('Speed Simulator initialized');
    }
    
    // Setup network request interception for simulation
    setupNetworkInterception() {
        const originalFetch = window.fetch;
        const originalXHROpen = XMLHttpRequest.prototype.open;
        const originalXHRSend = XMLHttpRequest.prototype.send;
        
        // Intercept fetch requests
        window.fetch = async (...args) => {
            if (this.isSimulating) {
                await this.simulateNetworkDelay();
                await this.simulatePacketLoss();
            }
            return originalFetch.apply(this, args);
        };
        
        // Intercept XMLHttpRequest
        XMLHttpRequest.prototype.open = function(method, url, ...args) {
            this._simulatedUrl = url;
            return originalXHROpen.apply(this, [method, url, ...args]);
        };
        
        XMLHttpRequest.prototype.send = function(data) {
            if (window.speedSimulator && window.speedSimulator.isSimulating) {
                window.speedSimulator.simulateXHRDelay(this);
            }
            return originalXHRSend.apply(this, [data]);
        };
    }
    
    // Setup performance monitoring
    setupPerformanceMonitoring() {
        // Monitor resource loading
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                this.updatePerformanceMetrics(entry);
            }
        });
        
        observer.observe({ entryTypes: ['resource', 'navigation', 'measure'] });
        
        // Monitor page load
        window.addEventListener('load', () => {
            this.calculateLoadMetrics();
        });
    }
    
    // Create simulation UI
    createSimulationUI() {
        const simulatorPanel = document.createElement('div');
        simulatorPanel.id = 'speed-simulator-panel';
        simulatorPanel.className = 'fixed top-4 left-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 z-50 max-w-sm';
        simulatorPanel.innerHTML = `
            <div class="mb-4">
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Speed Simulator</h3>
                <div class="flex items-center space-x-2 mb-3">
                    <input type="checkbox" id="simulation-toggle" class="rounded">
                    <label for="simulation-toggle" class="text-sm text-gray-700">Enable Simulation</label>
                </div>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Network Profile:</label>
                <select id="network-profile" class="w-full p-2 border border-gray-300 rounded text-sm">
                    <option value="2g">2G - Very Slow</option>
                    <option value="3g">3G - Slow</option>
                    <option value="3g-plus" selected>3G+ - Medium</option>
                    <option value="4g">4G - Fast</option>
                    <option value="5g">5G - Very Fast</option>
                    <option value="offline">Offline</option>
                </select>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Custom Settings:</label>
                <div class="space-y-2">
                    <div>
                        <label class="text-xs text-gray-600">Download Speed (Kbps):</label>
                        <input type="number" id="custom-download" class="w-full p-1 border border-gray-300 rounded text-xs" placeholder="500">
                    </div>
                    <div>
                        <label class="text-xs text-gray-600">Latency (ms):</label>
                        <input type="number" id="custom-latency" class="w-full p-1 border border-gray-300 rounded text-xs" placeholder="100">
                    </div>
                    <div>
                        <label class="text-xs text-gray-600">Packet Loss (%):</label>
                        <input type="number" id="custom-packet-loss" class="w-full p-1 border border-gray-300 rounded text-xs" placeholder="0.5" step="0.1">
                    </div>
                </div>
            </div>
            
            <div class="mb-4">
                <button id="start-simulation" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded text-sm font-medium">
                    Start Simulation
                </button>
                <button id="stop-simulation" class="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded text-sm font-medium mt-2" disabled>
                    Stop Simulation
                </button>
            </div>
            
            <div class="border-t pt-3">
                <h4 class="text-sm font-semibold text-gray-800 mb-2">Performance Metrics:</h4>
                <div class="text-xs space-y-1">
                    <div class="flex justify-between">
                        <span>Load Time:</span>
                        <span id="load-time">0ms</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Resources:</span>
                        <span id="resource-count">0</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Total Size:</span>
                        <span id="total-size">0KB</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Cache Hit Rate:</span>
                        <span id="cache-hit-rate">0%</span>
                    </div>
                    <div class="flex justify-between">
                        <span>Error Rate:</span>
                        <span id="error-rate">0%</span>
                    </div>
                </div>
            </div>
            
            <div class="mt-3">
                <button id="export-metrics" class="w-full bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded text-xs">
                    Export Metrics
                </button>
            </div>
        `;
        
        document.body.appendChild(simulatorPanel);
        this.setupSimulationEvents();
    }
    
    // Setup simulation event handlers
    setupSimulationEvents() {
        const toggle = document.getElementById('simulation-toggle');
        const profileSelect = document.getElementById('network-profile');
        const startBtn = document.getElementById('start-simulation');
        const stopBtn = document.getElementById('stop-simulation');
        const exportBtn = document.getElementById('export-metrics');
        
        toggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                this.startSimulation();
            } else {
                this.stopSimulation();
            }
        });
        
        profileSelect.addEventListener('change', (e) => {
            if (this.isSimulating) {
                this.updateSimulationProfile(e.target.value);
            }
        });
        
        startBtn.addEventListener('click', () => {
            this.startSimulation();
        });
        
        stopBtn.addEventListener('click', () => {
            this.stopSimulation();
        });
        
        exportBtn.addEventListener('click', () => {
            this.exportMetrics();
        });
    }
    
    // Start simulation
    startSimulation() {
        const profile = document.getElementById('network-profile').value;
        const customDownload = document.getElementById('custom-download').value;
        const customLatency = document.getElementById('custom-latency').value;
        const customPacketLoss = document.getElementById('custom-packet-loss').value;
        
        // Use custom settings if provided
        if (customDownload || customLatency || customPacketLoss) {
            this.currentSimulation = {
                downloadSpeed: parseInt(customDownload) || this.networkProfiles[profile].downloadSpeed,
                uploadSpeed: parseInt(customDownload) / 2 || this.networkProfiles[profile].uploadSpeed,
                latency: parseInt(customLatency) || this.networkProfiles[profile].latency,
                packetLoss: parseFloat(customPacketLoss) / 100 || this.networkProfiles[profile].packetLoss,
                description: 'Custom Profile'
            };
        } else {
            this.currentSimulation = { ...this.networkProfiles[profile] };
        }
        
        this.isSimulating = true;
        this.updateSimulationUI(true);
        
        // Notify the main app about simulation start
        if (window.Alpine && window.Alpine.store) {
            window.Alpine.store('simulation', {
                active: true,
                profile: this.currentSimulation
            });
        }
        
        console.log('Speed simulation started:', this.currentSimulation);
    }
    
    // Stop simulation
    stopSimulation() {
        this.isSimulating = false;
        this.currentSimulation = null;
        this.updateSimulationUI(false);
        
        // Notify the main app about simulation stop
        if (window.Alpine && window.Alpine.store) {
            window.Alpine.store('simulation', {
                active: false,
                profile: null
            });
        }
        
        console.log('Speed simulation stopped');
    }
    
    // Update simulation profile
    updateSimulationProfile(profile) {
        if (this.isSimulating) {
            this.currentSimulation = { ...this.networkProfiles[profile] };
            console.log('Simulation profile updated:', this.currentSimulation);
        }
    }
    
    // Simulate network delay
    async simulateNetworkDelay() {
        if (!this.currentSimulation) return;
        
        const delay = this.currentSimulation.latency + (Math.random() * 50); // Add jitter
        await new Promise(resolve => setTimeout(resolve, delay));
    }
    
    // Simulate packet loss
    async simulatePacketLoss() {
        if (!this.currentSimulation) return;
        
        if (Math.random() < this.currentSimulation.packetLoss) {
            throw new Error('Simulated packet loss');
        }
    }
    
    // Simulate XHR delay
    simulateXHRDelay(xhr) {
        if (!this.currentSimulation) return;
        
        const delay = this.currentSimulation.latency + (Math.random() * 50);
        setTimeout(() => {
            // Simulate packet loss
            if (Math.random() < this.currentSimulation.packetLoss) {
                xhr.dispatchEvent(new Event('error'));
                return;
            }
        }, delay);
    }
    
    // Update performance metrics
    updatePerformanceMetrics(entry) {
        this.performanceMetrics.resourceCount++;
        
        if (entry.transferSize) {
            this.performanceMetrics.totalSize += entry.transferSize;
        }
        
        // Check if resource was cached
        if (entry.transferSize === 0 && entry.decodedBodySize > 0) {
            this.performanceMetrics.cacheHitRate = 
                (this.performanceMetrics.cacheHitRate * (this.performanceMetrics.resourceCount - 1) + 1) / 
                this.performanceMetrics.resourceCount;
        }
        
        this.updateMetricsDisplay();
    }
    
    // Calculate load metrics
    calculateLoadMetrics() {
        const navigationEntry = performance.getEntriesByType('navigation')[0];
        if (navigationEntry) {
            this.performanceMetrics.loadTime = navigationEntry.loadEventEnd - navigationEntry.loadEventStart;
        }
        
        this.updateMetricsDisplay();
    }
    
    // Update metrics display
    updateMetricsDisplay() {
        document.getElementById('load-time').textContent = `${Math.round(this.performanceMetrics.loadTime)}ms`;
        document.getElementById('resource-count').textContent = this.performanceMetrics.resourceCount;
        document.getElementById('total-size').textContent = `${Math.round(this.performanceMetrics.totalSize / 1024)}KB`;
        document.getElementById('cache-hit-rate').textContent = `${Math.round(this.performanceMetrics.cacheHitRate * 100)}%`;
        document.getElementById('error-rate').textContent = `${Math.round(this.performanceMetrics.errorRate * 100)}%`;
    }
    
    // Update simulation UI
    updateSimulationUI(isSimulating) {
        document.getElementById('simulation-toggle').checked = isSimulating;
        document.getElementById('start-simulation').disabled = isSimulating;
        document.getElementById('stop-simulation').disabled = !isSimulating;
        document.getElementById('network-profile').disabled = isSimulating;
        
        if (isSimulating) {
            document.getElementById('speed-simulator-panel').classList.add('ring-2', 'ring-blue-500');
        } else {
            document.getElementById('speed-simulator-panel').classList.remove('ring-2', 'ring-blue-500');
        }
    }
    
    // Export metrics
    exportMetrics() {
        const metrics = {
            timestamp: new Date().toISOString(),
            simulation: this.currentSimulation,
            performance: this.performanceMetrics,
            userAgent: navigator.userAgent,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight
            }
        };
        
        const blob = new Blob([JSON.stringify(metrics, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `speed-simulation-metrics-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        console.log('Metrics exported:', metrics);
    }
    
    // Get current simulation status
    getSimulationStatus() {
        return {
            isSimulating: this.isSimulating,
            currentSimulation: this.currentSimulation,
            performanceMetrics: this.performanceMetrics
        };
    }
    
    // Reset metrics
    resetMetrics() {
        this.performanceMetrics = {
            loadTime: 0,
            resourceCount: 0,
            totalSize: 0,
            cacheHitRate: 0,
            errorRate: 0
        };
        this.updateMetricsDisplay();
    }
}

// Initialize speed simulator when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.speedSimulator = new SpeedSimulator();
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SpeedSimulator;
}
