// Performance Dashboard for Production Monitoring
// This module provides a real-time dashboard for monitoring production performance

class PerformanceDashboard {
    constructor(monitor, config = {}) {
        this.monitor = monitor;
        this.config = {
            updateInterval: 5000, // 5 seconds
            maxDataPoints: 50,
            enableCharts: true,
            enableAlerts: true,
            alertThresholds: {
                lcp: 4000, // 4s
                fid: 200,  // 200ms
                cls: 0.25, // 0.25
                errors: 5  // 5 errors per minute
            },
            ...config
        };
        
        this.dashboard = null;
        this.charts = {};
        this.alerts = [];
        this.isVisible = false;
        
        this.init();
    }
    
    // Initialize dashboard
    init() {
        this.createDashboard();
        this.setupCharts();
        this.setupAlerts();
        this.startUpdates();
        
        // Add keyboard shortcut to toggle dashboard
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'P') {
                e.preventDefault();
                this.toggle();
            }
        });
    }
    
    // Create dashboard HTML
    createDashboard() {
        this.dashboard = document.createElement('div');
        this.dashboard.id = 'performance-dashboard';
        this.dashboard.innerHTML = `
            <div class="dashboard-overlay">
                <div class="dashboard-container">
                    <div class="dashboard-header">
                        <h2>🚀 Performance Dashboard</h2>
                        <div class="dashboard-controls">
                            <button class="dashboard-toggle" onclick="window.performanceDashboard.toggle()">×</button>
                        </div>
                    </div>
                    
                    <div class="dashboard-content">
                        <!-- Web Vitals Section -->
                        <div class="dashboard-section">
                            <h3>📊 Core Web Vitals</h3>
                            <div class="metrics-grid">
                                <div class="metric-card" id="lcp-card">
                                    <div class="metric-label">LCP</div>
                                    <div class="metric-value" id="lcp-value">-</div>
                                    <div class="metric-threshold" id="lcp-threshold">≤ 2.5s</div>
                                    <div class="metric-status" id="lcp-status">-</div>
                                </div>
                                <div class="metric-card" id="fid-card">
                                    <div class="metric-label">FID</div>
                                    <div class="metric-value" id="fid-value">-</div>
                                    <div class="metric-threshold" id="fid-threshold">≤ 100ms</div>
                                    <div class="metric-status" id="fid-status">-</div>
                                </div>
                                <div class="metric-card" id="cls-card">
                                    <div class="metric-label">CLS</div>
                                    <div class="metric-value" id="cls-value">-</div>
                                    <div class="metric-threshold" id="cls-threshold">≤ 0.1</div>
                                    <div class="metric-status" id="cls-status">-</div>
                                </div>
                                <div class="metric-card" id="fcp-card">
                                    <div class="metric-label">FCP</div>
                                    <div class="metric-value" id="fcp-value">-</div>
                                    <div class="metric-threshold" id="fcp-threshold">≤ 1.8s</div>
                                    <div class="metric-status" id="fcp-status">-</div>
                                </div>
                                <div class="metric-card" id="ttfb-card">
                                    <div class="metric-label">TTFB</div>
                                    <div class="metric-value" id="ttfb-value">-</div>
                                    <div class="metric-threshold" id="ttfb-threshold">≤ 600ms</div>
                                    <div class="metric-status" id="ttfb-status">-</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Performance Score -->
                        <div class="dashboard-section">
                            <h3>🎯 Performance Score</h3>
                            <div class="score-container">
                                <div class="score-circle" id="score-circle">
                                    <div class="score-value" id="score-value">-</div>
                                    <div class="score-label">Score</div>
                                </div>
                                <div class="score-details" id="score-details">
                                    <div class="score-item">
                                        <span>Session Duration:</span>
                                        <span id="session-duration">-</span>
                                    </div>
                                    <div class="score-item">
                                        <span>Errors:</span>
                                        <span id="error-count">-</span>
                                    </div>
                                    <div class="score-item">
                                        <span>Resources:</span>
                                        <span id="resource-count">-</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Real-time Charts -->
                        <div class="dashboard-section">
                            <h3>📈 Real-time Metrics</h3>
                            <div class="charts-container">
                                <div class="chart-container">
                                    <canvas id="webvitals-chart" width="400" height="200"></canvas>
                                </div>
                                <div class="chart-container">
                                    <canvas id="errors-chart" width="400" height="200"></canvas>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Alerts -->
                        <div class="dashboard-section">
                            <h3>⚠️ Alerts</h3>
                            <div class="alerts-container" id="alerts-container">
                                <div class="no-alerts">No alerts</div>
                            </div>
                        </div>
                        
                        <!-- Session Info -->
                        <div class="dashboard-section">
                            <h3>ℹ️ Session Info</h3>
                            <div class="session-info" id="session-info">
                                <div class="info-item">
                                    <span>Session ID:</span>
                                    <span id="session-id">-</span>
                                </div>
                                <div class="info-item">
                                    <span>Connection:</span>
                                    <span id="connection-type">-</span>
                                </div>
                                <div class="info-item">
                                    <span>Viewport:</span>
                                    <span id="viewport-size">-</span>
                                </div>
                                <div class="info-item">
                                    <span>Memory:</span>
                                    <span id="memory-usage">-</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add CSS styles
        this.addStyles();
        
        // Hide by default
        this.dashboard.style.display = 'none';
        
        // Add to page
        document.body.appendChild(this.dashboard);
        
        // Make globally accessible
        window.performanceDashboard = this;
    }
    
    // Add CSS styles
    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            #performance-dashboard {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            }
            
            .dashboard-overlay {
                background: rgba(0, 0, 0, 0.8);
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            
            .dashboard-container {
                background: white;
                border-radius: 12px;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
                max-width: 1200px;
                max-height: 90vh;
                width: 100%;
                overflow: hidden;
                display: flex;
                flex-direction: column;
            }
            
            .dashboard-header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .dashboard-header h2 {
                margin: 0;
                font-size: 24px;
                font-weight: 600;
            }
            
            .dashboard-toggle {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                font-size: 24px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.2s;
            }
            
            .dashboard-toggle:hover {
                background: rgba(255, 255, 255, 0.3);
            }
            
            .dashboard-content {
                padding: 20px;
                overflow-y: auto;
                flex: 1;
            }
            
            .dashboard-section {
                margin-bottom: 30px;
            }
            
            .dashboard-section h3 {
                margin: 0 0 15px 0;
                font-size: 18px;
                font-weight: 600;
                color: #333;
            }
            
            .metrics-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
            }
            
            .metric-card {
                background: #f8f9fa;
                border-radius: 8px;
                padding: 15px;
                text-align: center;
                border: 2px solid transparent;
                transition: all 0.2s;
            }
            
            .metric-card.good {
                border-color: #28a745;
                background: #d4edda;
            }
            
            .metric-card.warning {
                border-color: #ffc107;
                background: #fff3cd;
            }
            
            .metric-card.bad {
                border-color: #dc3545;
                background: #f8d7da;
            }
            
            .metric-label {
                font-size: 14px;
                font-weight: 600;
                color: #666;
                margin-bottom: 5px;
            }
            
            .metric-value {
                font-size: 24px;
                font-weight: 700;
                color: #333;
                margin-bottom: 5px;
            }
            
            .metric-threshold {
                font-size: 12px;
                color: #666;
                margin-bottom: 5px;
            }
            
            .metric-status {
                font-size: 12px;
                font-weight: 600;
                text-transform: uppercase;
            }
            
            .metric-status.good {
                color: #28a745;
            }
            
            .metric-status.warning {
                color: #ffc107;
            }
            
            .metric-status.bad {
                color: #dc3545;
            }
            
            .score-container {
                display: flex;
                align-items: center;
                gap: 30px;
            }
            
            .score-circle {
                width: 120px;
                height: 120px;
                border-radius: 50%;
                background: conic-gradient(#28a745 0deg, #28a745 var(--score-angle, 0deg), #e9ecef var(--score-angle, 0deg));
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                position: relative;
            }
            
            .score-circle::before {
                content: '';
                position: absolute;
                width: 80px;
                height: 80px;
                background: white;
                border-radius: 50%;
            }
            
            .score-value {
                font-size: 24px;
                font-weight: 700;
                color: #333;
                z-index: 1;
            }
            
            .score-label {
                font-size: 12px;
                color: #666;
                z-index: 1;
            }
            
            .score-details {
                flex: 1;
            }
            
            .score-item {
                display: flex;
                justify-content: space-between;
                margin-bottom: 8px;
                font-size: 14px;
            }
            
            .charts-container {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
            }
            
            .chart-container {
                background: #f8f9fa;
                border-radius: 8px;
                padding: 15px;
            }
            
            .alerts-container {
                max-height: 200px;
                overflow-y: auto;
            }
            
            .alert {
                background: #fff3cd;
                border: 1px solid #ffeaa7;
                border-radius: 6px;
                padding: 10px;
                margin-bottom: 10px;
                font-size: 14px;
            }
            
            .alert.error {
                background: #f8d7da;
                border-color: #f5c6cb;
            }
            
            .alert.warning {
                background: #fff3cd;
                border-color: #ffeaa7;
            }
            
            .no-alerts {
                text-align: center;
                color: #666;
                font-style: italic;
            }
            
            .session-info {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 15px;
            }
            
            .info-item {
                display: flex;
                justify-content: space-between;
                padding: 8px 0;
                border-bottom: 1px solid #e9ecef;
                font-size: 14px;
            }
            
            .info-item:last-child {
                border-bottom: none;
            }
            
            @media (max-width: 768px) {
                .dashboard-container {
                    margin: 10px;
                    max-height: 95vh;
                }
                
                .metrics-grid {
                    grid-template-columns: 1fr 1fr;
                }
                
                .score-container {
                    flex-direction: column;
                    text-align: center;
                }
                
                .charts-container {
                    grid-template-columns: 1fr;
                }
                
                .session-info {
                    grid-template-columns: 1fr;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
    
    // Setup charts
    setupCharts() {
        if (!this.config.enableCharts) return;
        
        // Web Vitals chart
        const webVitalsCanvas = document.getElementById('webvitals-chart');
        if (webVitalsCanvas) {
            this.charts.webVitals = this.createChart(webVitalsCanvas, {
                type: 'line',
                data: {
                    labels: [],
                    datasets: [
                        {
                            label: 'LCP',
                            data: [],
                            borderColor: '#ff6384',
                            backgroundColor: 'rgba(255, 99, 132, 0.1)',
                            tension: 0.4
                        },
                        {
                            label: 'FID',
                            data: [],
                            borderColor: '#36a2eb',
                            backgroundColor: 'rgba(54, 162, 235, 0.1)',
                            tension: 0.4
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
        
        // Errors chart
        const errorsCanvas = document.getElementById('errors-chart');
        if (errorsCanvas) {
            this.charts.errors = this.createChart(errorsCanvas, {
                type: 'bar',
                data: {
                    labels: [],
                    datasets: [{
                        label: 'Errors',
                        data: [],
                        backgroundColor: '#ff6384',
                        borderColor: '#ff6384',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }
    
    // Create chart (simplified version)
    createChart(canvas, config) {
        // This is a simplified chart implementation
        // In a real application, you would use a library like Chart.js
        const ctx = canvas.getContext('2d');
        const chart = {
            canvas: canvas,
            ctx: ctx,
            config: config,
            data: config.data,
            update: function(newData) {
                // Simplified chart update
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                this.ctx.fillStyle = '#333';
                this.ctx.font = '12px Arial';
                this.ctx.fillText('Chart visualization would go here', 10, 20);
                this.ctx.fillText(`Data points: ${newData.length}`, 10, 40);
            }
        };
        
        return chart;
    }
    
    // Setup alerts
    setupAlerts() {
        if (!this.config.enableAlerts) return;
        
        // Monitor for threshold violations
        setInterval(() => {
            this.checkAlerts();
        }, 10000); // Check every 10 seconds
    }
    
    // Check for alerts
    checkAlerts() {
        const summary = this.monitor.getWebVitalsSummary();
        
        Object.entries(summary).forEach(([metric, data]) => {
            if (data.latest > this.config.alertThresholds[metric]) {
                this.addAlert({
                    type: 'warning',
                    message: `${metric.toUpperCase()} threshold exceeded: ${data.latest}ms (threshold: ${this.config.alertThresholds[metric]}ms)`,
                    timestamp: Date.now()
                });
            }
        });
        
        // Check error rate
        const errorCount = this.monitor.metrics.errors.length;
        if (errorCount > this.config.alertThresholds.errors) {
            this.addAlert({
                type: 'error',
                message: `High error rate: ${errorCount} errors detected`,
                timestamp: Date.now()
            });
        }
    }
    
    // Add alert
    addAlert(alert) {
        this.alerts.unshift(alert);
        
        // Keep only recent alerts
        if (this.alerts.length > 10) {
            this.alerts = this.alerts.slice(0, 10);
        }
        
        this.updateAlerts();
    }
    
    // Update alerts display
    updateAlerts() {
        const container = document.getElementById('alerts-container');
        if (!container) return;
        
        if (this.alerts.length === 0) {
            container.innerHTML = '<div class="no-alerts">No alerts</div>';
            return;
        }
        
        container.innerHTML = this.alerts.map(alert => `
            <div class="alert ${alert.type}">
                <div>${alert.message}</div>
                <div style="font-size: 12px; color: #666; margin-top: 5px;">
                    ${new Date(alert.timestamp).toLocaleTimeString()}
                </div>
            </div>
        `).join('');
    }
    
    // Start real-time updates
    startUpdates() {
        setInterval(() => {
            if (this.isVisible) {
                this.update();
            }
        }, this.config.updateInterval);
    }
    
    // Update dashboard
    update() {
        const summary = this.monitor.getMetricsSummary();
        const webVitals = summary.webVitals;
        
        // Update Web Vitals
        Object.entries(webVitals).forEach(([metric, data]) => {
            this.updateMetric(metric, data);
        });
        
        // Update performance score
        const score = this.monitor.getPerformanceScore();
        this.updateScore(score, summary);
        
        // Update session info
        this.updateSessionInfo();
        
        // Update charts
        this.updateCharts();
    }
    
    // Update individual metric
    updateMetric(metric, data) {
        const valueEl = document.getElementById(`${metric}-value`);
        const statusEl = document.getElementById(`${metric}-status`);
        const cardEl = document.getElementById(`${metric}-card`);
        
        if (valueEl) {
            valueEl.textContent = data.latest ? `${data.latest.toFixed(1)}${metric === 'cls' ? '' : 'ms'}` : '-';
        }
        
        if (statusEl && cardEl) {
            if (data.passed) {
                statusEl.textContent = 'Good';
                statusEl.className = 'metric-status good';
                cardEl.className = 'metric-card good';
            } else {
                statusEl.textContent = 'Poor';
                statusEl.className = 'metric-status bad';
                cardEl.className = 'metric-card bad';
            }
        }
    }
    
    // Update performance score
    updateScore(score, summary) {
        const scoreValueEl = document.getElementById('score-value');
        const scoreCircleEl = document.getElementById('score-circle');
        const sessionDurationEl = document.getElementById('session-duration');
        const errorCountEl = document.getElementById('error-count');
        const resourceCountEl = document.getElementById('resource-count');
        
        if (scoreValueEl) {
            scoreValueEl.textContent = score;
        }
        
        if (scoreCircleEl) {
            const angle = (score / 100) * 360;
            scoreCircleEl.style.setProperty('--score-angle', `${angle}deg`);
        }
        
        if (sessionDurationEl) {
            sessionDurationEl.textContent = this.formatDuration(summary.duration);
        }
        
        if (errorCountEl) {
            errorCountEl.textContent = summary.errors;
        }
        
        if (resourceCountEl) {
            resourceCountEl.textContent = summary.resources;
        }
    }
    
    // Update session info
    updateSessionInfo() {
        const sessionIdEl = document.getElementById('session-id');
        const connectionTypeEl = document.getElementById('connection-type');
        const viewportSizeEl = document.getElementById('viewport-size');
        const memoryUsageEl = document.getElementById('memory-usage');
        
        if (sessionIdEl) {
            sessionIdEl.textContent = this.monitor.sessionId.substring(0, 20) + '...';
        }
        
        if (connectionTypeEl && navigator.connection) {
            connectionTypeEl.textContent = navigator.connection.effectiveType || 'Unknown';
        }
        
        if (viewportSizeEl) {
            viewportSizeEl.textContent = `${window.innerWidth} × ${window.innerHeight}`;
        }
        
        if (memoryUsageEl && performance.memory) {
            const used = (performance.memory.usedJSHeapSize / 1024 / 1024).toFixed(1);
            const total = (performance.memory.totalJSHeapSize / 1024 / 1024).toFixed(1);
            memoryUsageEl.textContent = `${used}MB / ${total}MB`;
        }
    }
    
    // Update charts
    updateCharts() {
        if (!this.config.enableCharts) return;
        
        // Update Web Vitals chart
        if (this.charts.webVitals) {
            const webVitals = this.monitor.metrics.webVitals.slice(-this.config.maxDataPoints);
            this.charts.webVitals.update(webVitals);
        }
        
        // Update errors chart
        if (this.charts.errors) {
            const errors = this.monitor.metrics.errors.slice(-this.config.maxDataPoints);
            this.charts.errors.update(errors);
        }
    }
    
    // Format duration
    formatDuration(ms) {
        const seconds = Math.floor(ms / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        if (hours > 0) {
            return `${hours}h ${minutes % 60}m`;
        } else if (minutes > 0) {
            return `${minutes}m ${seconds % 60}s`;
        } else {
            return `${seconds}s`;
        }
    }
    
    // Toggle dashboard visibility
    toggle() {
        this.isVisible = !this.isVisible;
        this.dashboard.style.display = this.isVisible ? 'block' : 'none';
        
        if (this.isVisible) {
            this.update();
        }
    }
    
    // Show dashboard
    show() {
        this.isVisible = true;
        this.dashboard.style.display = 'block';
        this.update();
    }
    
    // Hide dashboard
    hide() {
        this.isVisible = false;
        this.dashboard.style.display = 'none';
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceDashboard;
} else {
    window.PerformanceDashboard = PerformanceDashboard;
}
