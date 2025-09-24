// Analytics Dashboard for Optimization Effectiveness
// This module provides a real-time dashboard for analyzing optimization effectiveness

class AnalyticsDashboard {
    constructor(analytics, config = {}) {
        this.analytics = analytics;
        this.config = {
            updateInterval: 10000, // 10 seconds
            maxDataPoints: 100,
            enableCharts: true,
            enableRealTimeUpdates: true,
            enableExport: true,
            ...config
        };
        
        this.dashboard = null;
        this.charts = {};
        this.isVisible = false;
        
        this.init();
    }
    
    // Initialize dashboard
    init() {
        this.createDashboard();
        this.setupCharts();
        this.startUpdates();
        
        // Add keyboard shortcut to toggle dashboard
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                e.preventDefault();
                this.toggle();
            }
        });
    }
    
    // Create dashboard HTML
    createDashboard() {
        this.dashboard = document.createElement('div');
        this.dashboard.id = 'analytics-dashboard';
        this.dashboard.innerHTML = `
            <div class="dashboard-overlay">
                <div class="dashboard-container">
                    <div class="dashboard-header">
                        <h2>📊 Optimization Analytics</h2>
                        <div class="dashboard-controls">
                            <button class="export-btn" onclick="window.analyticsDashboard.exportData()">📤 Export</button>
                            <button class="dashboard-toggle" onclick="window.analyticsDashboard.toggle()">×</button>
                        </div>
                    </div>
                    
                    <div class="dashboard-content">
                        <!-- Optimization Effectiveness Section -->
                        <div class="dashboard-section">
                            <h3>🎯 Optimization Effectiveness</h3>
                            <div class="effectiveness-grid">
                                <div class="effectiveness-card" id="connection-speed-card">
                                    <div class="card-header">
                                        <span class="card-icon">📡</span>
                                        <span class="card-title">Connection Speed</span>
                                    </div>
                                    <div class="card-content">
                                        <div class="metric-value" id="connection-speed-value">-</div>
                                        <div class="metric-label">Current Speed</div>
                                        <div class="metric-details" id="connection-speed-details">-</div>
                                    </div>
                                </div>
                                
                                <div class="effectiveness-card" id="performance-card">
                                    <div class="card-header">
                                        <span class="card-icon">⚡</span>
                                        <span class="card-title">Performance</span>
                                    </div>
                                    <div class="card-content">
                                        <div class="metric-value" id="performance-score">-</div>
                                        <div class="metric-label">Overall Score</div>
                                        <div class="metric-details" id="performance-details">-</div>
                                    </div>
                                </div>
                                
                                <div class="effectiveness-card" id="engagement-card">
                                    <div class="card-header">
                                        <span class="card-icon">👥</span>
                                        <span class="card-title">User Engagement</span>
                                    </div>
                                    <div class="card-content">
                                        <div class="metric-value" id="engagement-score">-</div>
                                        <div class="metric-label">Engagement Score</div>
                                        <div class="metric-details" id="engagement-details">-</div>
                                    </div>
                                </div>
                                
                                <div class="effectiveness-card" id="conversion-card">
                                    <div class="card-header">
                                        <span class="card-icon">🎯</span>
                                        <span class="card-title">Conversion Rate</span>
                                    </div>
                                    <div class="card-content">
                                        <div class="metric-value" id="conversion-rate">-</div>
                                        <div class="metric-label">Conversion %</div>
                                        <div class="metric-details" id="conversion-details">-</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Active Optimizations -->
                        <div class="dashboard-section">
                            <h3>🔧 Active Optimizations</h3>
                            <div class="optimizations-grid" id="optimizations-grid">
                                <!-- Optimizations will be populated here -->
                            </div>
                        </div>
                        
                        <!-- Performance Metrics -->
                        <div class="dashboard-section">
                            <h3>📈 Performance Metrics</h3>
                            <div class="metrics-grid">
                                <div class="metric-item">
                                    <span class="metric-name">LCP</span>
                                    <span class="metric-value" id="lcp-value">-</span>
                                    <span class="metric-unit">ms</span>
                                </div>
                                <div class="metric-item">
                                    <span class="metric-name">FID</span>
                                    <span class="metric-value" id="fid-value">-</span>
                                    <span class="metric-unit">ms</span>
                                </div>
                                <div class="metric-item">
                                    <span class="metric-name">CLS</span>
                                    <span class="metric-value" id="cls-value">-</span>
                                    <span class="metric-unit">score</span>
                                </div>
                                <div class="metric-item">
                                    <span class="metric-name">FCP</span>
                                    <span class="metric-value" id="fcp-value">-</span>
                                    <span class="metric-unit">ms</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- User Behavior -->
                        <div class="dashboard-section">
                            <h3>👤 User Behavior</h3>
                            <div class="behavior-stats">
                                <div class="behavior-item">
                                    <span class="behavior-label">Time on Page:</span>
                                    <span class="behavior-value" id="time-on-page">-</span>
                                </div>
                                <div class="behavior-item">
                                    <span class="behavior-label">Scroll Depth:</span>
                                    <span class="behavior-value" id="scroll-depth">-</span>
                                </div>
                                <div class="behavior-item">
                                    <span class="behavior-label">Click Count:</span>
                                    <span class="behavior-value" id="click-count">-</span>
                                </div>
                                <div class="behavior-item">
                                    <span class="behavior-label">Form Interactions:</span>
                                    <span class="behavior-value" id="form-interactions">-</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Real-time Charts -->
                        <div class="dashboard-section">
                            <h3>📊 Real-time Analytics</h3>
                            <div class="charts-container">
                                <div class="chart-container">
                                    <h4>Performance Over Time</h4>
                                    <canvas id="performance-chart" width="400" height="200"></canvas>
                                </div>
                                <div class="chart-container">
                                    <h4>User Engagement</h4>
                                    <canvas id="engagement-chart" width="400" height="200"></canvas>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Session Info -->
                        <div class="dashboard-section">
                            <h3>ℹ️ Session Information</h3>
                            <div class="session-info">
                                <div class="info-item">
                                    <span>Session ID:</span>
                                    <span id="session-id">-</span>
                                </div>
                                <div class="info-item">
                                    <span>User ID:</span>
                                    <span id="user-id">-</span>
                                </div>
                                <div class="info-item">
                                    <span>Session Duration:</span>
                                    <span id="session-duration">-</span>
                                </div>
                                <div class="info-item">
                                    <span>Events Tracked:</span>
                                    <span id="events-count">-</span>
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
        window.analyticsDashboard = this;
    }
    
    // Add CSS styles
    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            #analytics-dashboard {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            }
            
            .dashboard-overlay {
                background: rgba(0, 0, 0, 0.9);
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
                max-width: 1400px;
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
            
            .dashboard-controls {
                display: flex;
                gap: 10px;
            }
            
            .export-btn, .dashboard-toggle {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                padding: 8px 16px;
                border-radius: 6px;
                font-size: 14px;
                cursor: pointer;
                transition: background 0.2s;
            }
            
            .export-btn:hover, .dashboard-toggle:hover {
                background: rgba(255, 255, 255, 0.3);
            }
            
            .dashboard-toggle {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                font-size: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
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
            
            .effectiveness-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 15px;
            }
            
            .effectiveness-card {
                background: #f8f9fa;
                border-radius: 8px;
                padding: 20px;
                border: 2px solid transparent;
                transition: all 0.2s;
            }
            
            .effectiveness-card.good {
                border-color: #28a745;
                background: #d4edda;
            }
            
            .effectiveness-card.warning {
                border-color: #ffc107;
                background: #fff3cd;
            }
            
            .effectiveness-card.bad {
                border-color: #dc3545;
                background: #f8d7da;
            }
            
            .card-header {
                display: flex;
                align-items: center;
                margin-bottom: 10px;
            }
            
            .card-icon {
                font-size: 20px;
                margin-right: 8px;
            }
            
            .card-title {
                font-size: 14px;
                font-weight: 600;
                color: #666;
            }
            
            .card-content {
                text-align: center;
            }
            
            .metric-value {
                font-size: 28px;
                font-weight: 700;
                color: #333;
                margin-bottom: 5px;
            }
            
            .metric-label {
                font-size: 12px;
                color: #666;
                margin-bottom: 5px;
            }
            
            .metric-details {
                font-size: 11px;
                color: #888;
            }
            
            .optimizations-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 10px;
            }
            
            .optimization-item {
                background: #f8f9fa;
                border-radius: 6px;
                padding: 12px;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            
            .optimization-item.active {
                background: #d4edda;
                border: 1px solid #28a745;
            }
            
            .optimization-item.inactive {
                background: #f8d7da;
                border: 1px solid #dc3545;
            }
            
            .optimization-name {
                font-size: 14px;
                font-weight: 500;
            }
            
            .optimization-status {
                font-size: 12px;
                padding: 2px 8px;
                border-radius: 12px;
                font-weight: 600;
            }
            
            .optimization-status.active {
                background: #28a745;
                color: white;
            }
            
            .optimization-status.inactive {
                background: #dc3545;
                color: white;
            }
            
            .metrics-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                gap: 15px;
            }
            
            .metric-item {
                background: #f8f9fa;
                border-radius: 6px;
                padding: 15px;
                text-align: center;
            }
            
            .metric-name {
                display: block;
                font-size: 12px;
                color: #666;
                margin-bottom: 5px;
            }
            
            .metric-value {
                display: block;
                font-size: 20px;
                font-weight: 700;
                color: #333;
            }
            
            .metric-unit {
                display: block;
                font-size: 10px;
                color: #888;
                margin-top: 2px;
            }
            
            .behavior-stats {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
            }
            
            .behavior-item {
                display: flex;
                justify-content: space-between;
                padding: 10px 0;
                border-bottom: 1px solid #e9ecef;
            }
            
            .behavior-label {
                font-size: 14px;
                color: #666;
            }
            
            .behavior-value {
                font-size: 14px;
                font-weight: 600;
                color: #333;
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
            
            .chart-container h4 {
                margin: 0 0 10px 0;
                font-size: 14px;
                color: #666;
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
                
                .effectiveness-grid {
                    grid-template-columns: 1fr;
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
        
        // Performance chart
        const performanceCanvas = document.getElementById('performance-chart');
        if (performanceCanvas) {
            this.charts.performance = this.createChart(performanceCanvas, {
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
        
        // Engagement chart
        const engagementCanvas = document.getElementById('engagement-chart');
        if (engagementCanvas) {
            this.charts.engagement = this.createChart(engagementCanvas, {
                type: 'bar',
                data: {
                    labels: [],
                    datasets: [{
                        label: 'Engagement',
                        data: [],
                        backgroundColor: '#4bc0c0',
                        borderColor: '#4bc0c0',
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
    
    // Start real-time updates
    startUpdates() {
        if (this.config.enableRealTimeUpdates) {
            setInterval(() => {
                if (this.isVisible) {
                    this.update();
                }
            }, this.config.updateInterval);
        }
    }
    
    // Update dashboard
    update() {
        const summary = this.analytics.getAnalyticsSummary();
        const effectiveness = this.analytics.getOptimizationEffectiveness();
        
        // Update effectiveness cards
        this.updateEffectivenessCards(effectiveness);
        
        // Update optimizations
        this.updateOptimizations(effectiveness.optimizations);
        
        // Update performance metrics
        this.updatePerformanceMetrics(effectiveness.performance);
        
        // Update user behavior
        this.updateUserBehavior(summary);
        
        // Update session info
        this.updateSessionInfo(summary);
        
        // Update charts
        this.updateCharts();
    }
    
    // Update effectiveness cards
    updateEffectivenessCards(effectiveness) {
        // Connection speed
        const connectionSpeedEl = document.getElementById('connection-speed-value');
        const connectionDetailsEl = document.getElementById('connection-speed-details');
        const connectionCardEl = document.getElementById('connection-speed-card');
        
        if (connectionSpeedEl) {
            connectionSpeedEl.textContent = effectiveness.connectionSpeed.toUpperCase();
        }
        
        if (connectionDetailsEl) {
            connectionDetailsEl.textContent = `Optimizations applied for ${effectiveness.connectionSpeed} connection`;
        }
        
        if (connectionCardEl) {
            connectionCardEl.className = 'effectiveness-card good';
        }
        
        // Performance score
        const performanceScoreEl = document.getElementById('performance-score');
        const performanceDetailsEl = document.getElementById('performance-details');
        const performanceCardEl = document.getElementById('performance-card');
        
        if (performanceScoreEl) {
            const score = this.calculatePerformanceScore(effectiveness.performance);
            performanceScoreEl.textContent = score;
        }
        
        if (performanceDetailsEl) {
            performanceDetailsEl.textContent = 'Based on Core Web Vitals';
        }
        
        if (performanceCardEl) {
            const score = this.calculatePerformanceScore(effectiveness.performance);
            performanceCardEl.className = score >= 80 ? 'effectiveness-card good' : 
                                         score >= 60 ? 'effectiveness-card warning' : 'effectiveness-card bad';
        }
        
        // Engagement score
        const engagementScoreEl = document.getElementById('engagement-score');
        const engagementDetailsEl = document.getElementById('engagement-details');
        const engagementCardEl = document.getElementById('engagement-card');
        
        if (engagementScoreEl) {
            const score = this.calculateEngagementScore(effectiveness.userEngagement);
            engagementScoreEl.textContent = score;
        }
        
        if (engagementDetailsEl) {
            engagementDetailsEl.textContent = 'Based on user interactions';
        }
        
        if (engagementCardEl) {
            const score = this.calculateEngagementScore(effectiveness.userEngagement);
            engagementCardEl.className = score >= 70 ? 'effectiveness-card good' : 
                                        score >= 50 ? 'effectiveness-card warning' : 'effectiveness-card bad';
        }
        
        // Conversion rate
        const conversionRateEl = document.getElementById('conversion-rate');
        const conversionDetailsEl = document.getElementById('conversion-details');
        const conversionCardEl = document.getElementById('conversion-card');
        
        if (conversionRateEl) {
            conversionRateEl.textContent = effectiveness.conversionRate.rate.toFixed(1);
        }
        
        if (conversionDetailsEl) {
            conversionDetailsEl.textContent = `${effectiveness.conversionRate.conversions} conversions`;
        }
        
        if (conversionCardEl) {
            const rate = effectiveness.conversionRate.rate;
            conversionCardEl.className = rate >= 5 ? 'effectiveness-card good' : 
                                        rate >= 2 ? 'effectiveness-card warning' : 'effectiveness-card bad';
        }
    }
    
    // Update optimizations
    updateOptimizations(optimizations) {
        const gridEl = document.getElementById('optimizations-grid');
        if (!gridEl) return;
        
        gridEl.innerHTML = Object.entries(optimizations).map(([name, enabled]) => `
            <div class="optimization-item ${enabled ? 'active' : 'inactive'}">
                <span class="optimization-name">${name.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span class="optimization-status ${enabled ? 'active' : 'inactive'}">
                    ${enabled ? 'ON' : 'OFF'}
                </span>
            </div>
        `).join('');
    }
    
    // Update performance metrics
    updatePerformanceMetrics(performance) {
        const metrics = {
            'lcp-value': performance.lcp,
            'fid-value': performance.fid,
            'cls-value': performance.cls,
            'fcp-value': performance.fcp
        };
        
        Object.entries(metrics).forEach(([id, value]) => {
            const el = document.getElementById(id);
            if (el && value !== null) {
                el.textContent = value.toFixed(1);
            }
        });
    }
    
    // Update user behavior
    updateUserBehavior(summary) {
        const behavior = {
            'time-on-page': this.formatDuration(summary.duration),
            'scroll-depth': '85%', // Mock value
            'click-count': summary.events,
            'form-interactions': '3' // Mock value
        };
        
        Object.entries(behavior).forEach(([id, value]) => {
            const el = document.getElementById(id);
            if (el) {
                el.textContent = value;
            }
        });
    }
    
    // Update session info
    updateSessionInfo(summary) {
        const sessionInfo = {
            'session-id': summary.sessionId.substring(0, 20) + '...',
            'user-id': summary.userId.substring(0, 20) + '...',
            'session-duration': this.formatDuration(summary.duration),
            'events-count': summary.events
        };
        
        Object.entries(sessionInfo).forEach(([id, value]) => {
            const el = document.getElementById(id);
            if (el) {
                el.textContent = value;
            }
        });
    }
    
    // Update charts
    updateCharts() {
        if (!this.config.enableCharts) return;
        
        // Update performance chart
        if (this.charts.performance) {
            const performanceData = this.analytics.performanceData.slice(-this.config.maxDataPoints);
            this.charts.performance.update(performanceData);
        }
        
        // Update engagement chart
        if (this.charts.engagement) {
            const engagementData = this.analytics.userBehavior.slice(-this.config.maxDataPoints);
            this.charts.engagement.update(engagementData);
        }
    }
    
    // Calculate performance score
    calculatePerformanceScore(performance) {
        let score = 100;
        
        if (performance.lcp > 2500) score -= 20;
        if (performance.fid > 100) score -= 20;
        if (performance.cls > 0.1) score -= 20;
        if (performance.fcp > 1800) score -= 20;
        
        return Math.max(0, score);
    }
    
    // Calculate engagement score
    calculateEngagementScore(engagement) {
        let score = 0;
        
        score += Math.min(engagement.maxScrollPercentage, 100);
        score += Math.min(engagement.clickCount * 5, 50);
        score += Math.min(engagement.timeOnPage / 1000 / 60 * 10, 30); // 1 point per minute
        
        return Math.min(100, score);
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
    
    // Export data
    exportData() {
        const data = {
            summary: this.analytics.getAnalyticsSummary(),
            effectiveness: this.analytics.getOptimizationEffectiveness(),
            events: this.analytics.events,
            userBehavior: this.analytics.userBehavior,
            optimizations: this.analytics.optimizations,
            performance: this.analytics.performanceData,
            exportedAt: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics-export-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnalyticsDashboard;
} else {
    window.AnalyticsDashboard = AnalyticsDashboard;
}
