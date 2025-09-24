// Advanced Analytics Dashboard
// Real-time performance analytics and insights visualization

class AdvancedAnalyticsDashboard {
    constructor(monitor) {
        this.monitor = monitor;
        this.dashboard = null;
        this.charts = {};
        this.isVisible = false;
        this.updateInterval = null;
        
        this.init();
    }
    
    init() {
        this.createDashboard();
        this.setupEventListeners();
        this.startRealTimeUpdates();
        
        console.log('📊 Advanced Analytics Dashboard initialized');
    }
    
    createDashboard() {
        // Create dashboard container
        this.dashboard = document.createElement('div');
        this.dashboard.id = 'advanced-analytics-dashboard';
        this.dashboard.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 hidden';
        this.dashboard.innerHTML = `
            <div class="flex items-center justify-center min-h-screen p-4">
                <div class="bg-white rounded-lg shadow-2xl w-full max-w-7xl max-h-screen overflow-hidden">
                    <!-- Header -->
                    <div class="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
                        <div class="flex items-center justify-between">
                            <div>
                                <h2 class="text-2xl font-bold">Advanced Performance Analytics</h2>
                                <p class="text-blue-100 mt-1">Real-time performance monitoring and insights</p>
                            </div>
                            <button id="close-dashboard" class="text-white hover:text-gray-200 transition-colors">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Content -->
                    <div class="p-6 overflow-y-auto max-h-screen">
                        <!-- Performance Overview -->
                        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                            <div class="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-200">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="text-green-600 text-sm font-medium">Performance Score</p>
                                        <p class="text-3xl font-bold text-green-900" id="performance-score">--</p>
                                    </div>
                                    <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                                        <span class="text-white text-xl">📊</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="text-blue-600 text-sm font-medium">Load Time</p>
                                        <p class="text-3xl font-bold text-blue-900" id="load-time">--</p>
                                    </div>
                                    <div class="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                                        <span class="text-white text-xl">⚡</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="text-purple-600 text-sm font-medium">Memory Usage</p>
                                        <p class="text-3xl font-bold text-purple-900" id="memory-usage">--</p>
                                    </div>
                                    <div class="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                                        <span class="text-white text-xl">🧠</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border border-orange-200">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <p class="text-orange-600 text-sm font-medium">Resource Count</p>
                                        <p class="text-3xl font-bold text-orange-900" id="resource-count">--</p>
                                    </div>
                                    <div class="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                                        <span class="text-white text-xl">📦</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Charts Section -->
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                            <!-- Performance Trends -->
                            <div class="bg-white border border-gray-200 rounded-lg p-6">
                                <h3 class="text-lg font-semibold text-gray-900 mb-4">Performance Trends</h3>
                                <div id="performance-trends-chart" class="h-64"></div>
                            </div>
                            
                            <!-- Resource Distribution -->
                            <div class="bg-white border border-gray-200 rounded-lg p-6">
                                <h3 class="text-lg font-semibold text-gray-900 mb-4">Resource Distribution</h3>
                                <div id="resource-distribution-chart" class="h-64"></div>
                            </div>
                        </div>
                        
                        <!-- Performance Budget -->
                        <div class="bg-white border border-gray-200 rounded-lg p-6 mb-8">
                            <h3 class="text-lg font-semibold text-gray-900 mb-4">Performance Budget</h3>
                            <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
                                <div class="text-center">
                                    <div class="text-sm text-gray-600 mb-2">JavaScript</div>
                                    <div class="w-full bg-gray-200 rounded-full h-4 mb-2">
                                        <div id="js-budget" class="bg-blue-600 h-4 rounded-full transition-all duration-300" style="width: 0%"></div>
                                    </div>
                                    <div class="text-xs text-gray-500" id="js-budget-text">0KB / 300KB</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-sm text-gray-600 mb-2">CSS</div>
                                    <div class="w-full bg-gray-200 rounded-full h-4 mb-2">
                                        <div id="css-budget" class="bg-green-600 h-4 rounded-full transition-all duration-300" style="width: 0%"></div>
                                    </div>
                                    <div class="text-xs text-gray-500" id="css-budget-text">0KB / 50KB</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-sm text-gray-600 mb-2">Images</div>
                                    <div class="w-full bg-gray-200 rounded-full h-4 mb-2">
                                        <div id="images-budget" class="bg-purple-600 h-4 rounded-full transition-all duration-300" style="width: 0%"></div>
                                    </div>
                                    <div class="text-xs text-gray-500" id="images-budget-text">0KB / 1MB</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-sm text-gray-600 mb-2">Fonts</div>
                                    <div class="w-full bg-gray-200 rounded-full h-4 mb-2">
                                        <div id="fonts-budget" class="bg-orange-600 h-4 rounded-full transition-all duration-300" style="width: 0%"></div>
                                    </div>
                                    <div class="text-xs text-gray-500" id="fonts-budget-text">0KB / 100KB</div>
                                </div>
                                <div class="text-center">
                                    <div class="text-sm text-gray-600 mb-2">Total</div>
                                    <div class="w-full bg-gray-200 rounded-full h-4 mb-2">
                                        <div id="total-budget" class="bg-red-600 h-4 rounded-full transition-all duration-300" style="width: 0%"></div>
                                    </div>
                                    <div class="text-xs text-gray-500" id="total-budget-text">0KB / 2MB</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Insights and Recommendations -->
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                            <!-- Performance Insights -->
                            <div class="bg-white border border-gray-200 rounded-lg p-6">
                                <h3 class="text-lg font-semibold text-gray-900 mb-4">Performance Insights</h3>
                                <div id="performance-insights" class="space-y-3">
                                    <div class="text-gray-500 text-sm">Loading insights...</div>
                                </div>
                            </div>
                            
                            <!-- Recommendations -->
                            <div class="bg-white border border-gray-200 rounded-lg p-6">
                                <h3 class="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
                                <div id="recommendations" class="space-y-3">
                                    <div class="text-gray-500 text-sm">Loading recommendations...</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Alerts and Anomalies -->
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <!-- Alerts -->
                            <div class="bg-white border border-gray-200 rounded-lg p-6">
                                <h3 class="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h3>
                                <div id="alerts" class="space-y-3">
                                    <div class="text-gray-500 text-sm">No alerts</div>
                                </div>
                            </div>
                            
                            <!-- Anomalies -->
                            <div class="bg-white border border-gray-200 rounded-lg p-6">
                                <h3 class="text-lg font-semibold text-gray-900 mb-4">Performance Anomalies</h3>
                                <div id="anomalies" class="space-y-3">
                                    <div class="text-gray-500 text-sm">No anomalies detected</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(this.dashboard);
    }
    
    setupEventListeners() {
        // Close dashboard
        document.getElementById('close-dashboard').addEventListener('click', () => {
            this.hide();
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isVisible) {
                this.hide();
            }
        });
        
        // Close on backdrop click
        this.dashboard.addEventListener('click', (e) => {
            if (e.target === this.dashboard) {
                this.hide();
            }
        });
    }
    
    startRealTimeUpdates() {
        this.updateInterval = setInterval(() => {
            if (this.isVisible) {
                this.updateDashboard();
            }
        }, 2000); // Update every 2 seconds
    }
    
    show() {
        this.dashboard.classList.remove('hidden');
        this.isVisible = true;
        this.updateDashboard();
    }
    
    hide() {
        this.dashboard.classList.add('hidden');
        this.isVisible = false;
    }
    
    updateDashboard() {
        if (!this.monitor) return;
        
        const analytics = this.monitor.getAnalytics();
        const performanceScore = this.monitor.getPerformanceScore();
        
        // Update overview metrics
        this.updateOverviewMetrics(analytics, performanceScore);
        
        // Update performance budget
        this.updatePerformanceBudget(analytics.performanceBudget);
        
        // Update insights and recommendations
        this.updateInsights(analytics.insights);
        
        // Update alerts and anomalies
        this.updateAlerts(analytics.insights.alerts);
        this.updateAnomalies(analytics.historical.anomalies);
        
        // Update charts
        this.updateCharts(analytics);
    }
    
    updateOverviewMetrics(analytics, performanceScore) {
        document.getElementById('performance-score').textContent = performanceScore;
        
        const performance = analytics.realTime.performance;
        if (performance) {
            document.getElementById('load-time').textContent = `${(performance.loadTime / 1000).toFixed(2)}s`;
            
            if (performance.memory) {
                const memoryMB = (performance.memory.used / 1024 / 1024).toFixed(1);
                document.getElementById('memory-usage').textContent = `${memoryMB}MB`;
            }
        }
        
        const resources = analytics.realTime.resources;
        if (resources) {
            document.getElementById('resource-count').textContent = resources.count;
        }
    }
    
    updatePerformanceBudget(performanceBudget) {
        const budget = this.monitor.config.budget;
        const current = performanceBudget.current;
        
        // Update progress bars
        this.updateBudgetBar('js-budget', 'js-budget-text', current.js, budget.js, 'KB');
        this.updateBudgetBar('css-budget', 'css-budget-text', current.css, budget.css, 'KB');
        this.updateBudgetBar('images-budget', 'images-budget-text', current.images, budget.images, 'KB');
        this.updateBudgetBar('fonts-budget', 'fonts-budget-text', current.fonts, budget.fonts, 'KB');
        this.updateBudgetBar('total-budget', 'total-budget-text', current.total, budget.total, 'KB');
    }
    
    updateBudgetBar(barId, textId, current, budget, unit) {
        const percentage = Math.min((current / budget) * 100, 100);
        const bar = document.getElementById(barId);
        const text = document.getElementById(textId);
        
        if (bar) {
            bar.style.width = `${percentage}%`;
            
            // Change color based on usage
            if (percentage > 90) {
                bar.className = bar.className.replace(/bg-\w+-600/, 'bg-red-600');
            } else if (percentage > 70) {
                bar.className = bar.className.replace(/bg-\w+-600/, 'bg-yellow-600');
            }
        }
        
        if (text) {
            const currentFormatted = unit === 'KB' ? (current / 1024).toFixed(1) : (current / 1024 / 1024).toFixed(1);
            const budgetFormatted = unit === 'KB' ? (budget / 1024).toFixed(1) : (budget / 1024 / 1024).toFixed(1);
            text.textContent = `${currentFormatted}${unit} / ${budgetFormatted}${unit}`;
        }
    }
    
    updateInsights(insights) {
        // Update performance insights
        const insightsContainer = document.getElementById('performance-insights');
        if (insightsContainer) {
            const patterns = this.monitor.userBehavior.patterns;
            if (patterns) {
                insightsContainer.innerHTML = Object.entries(patterns)
                    .map(([key, value]) => `
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span class="text-sm font-medium text-gray-700">${this.formatPatternName(key)}</span>
                            <span class="px-2 py-1 rounded-full text-xs font-medium ${value ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}">
                                ${value ? 'Detected' : 'Normal'}
                            </span>
                        </div>
                    `).join('');
            }
        }
        
        // Update recommendations
        const recommendationsContainer = document.getElementById('recommendations');
        if (recommendationsContainer) {
            if (insights.recommendations && insights.recommendations.length > 0) {
                recommendationsContainer.innerHTML = insights.recommendations
                    .slice(0, 5)
                    .map(rec => `
                        <div class="p-3 border-l-4 ${this.getPriorityColor(rec.priority)} bg-gray-50 rounded-r-lg">
                            <div class="flex items-center justify-between mb-1">
                                <h4 class="text-sm font-medium text-gray-900">${rec.title}</h4>
                                <span class="px-2 py-1 rounded-full text-xs font-medium ${this.getPriorityColor(rec.priority)}">
                                    ${rec.priority}
                                </span>
                            </div>
                            <p class="text-xs text-gray-600">${rec.description}</p>
                        </div>
                    `).join('');
            } else {
                recommendationsContainer.innerHTML = '<div class="text-gray-500 text-sm">No recommendations at this time</div>';
            }
        }
    }
    
    updateAlerts(alerts) {
        const alertsContainer = document.getElementById('alerts');
        if (alertsContainer) {
            if (alerts && alerts.length > 0) {
                alertsContainer.innerHTML = alerts
                    .slice(-5)
                    .reverse()
                    .map(alert => `
                        <div class="p-3 border-l-4 ${this.getSeverityColor(alert.severity)} bg-gray-50 rounded-r-lg">
                            <div class="flex items-center justify-between mb-1">
                                <span class="text-sm font-medium text-gray-900">${alert.type}</span>
                                <span class="text-xs text-gray-500">${new Date(alert.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <p class="text-xs text-gray-600">${alert.message}</p>
                        </div>
                    `).join('');
            } else {
                alertsContainer.innerHTML = '<div class="text-gray-500 text-sm">No alerts</div>';
            }
        }
    }
    
    updateAnomalies(anomalies) {
        const anomaliesContainer = document.getElementById('anomalies');
        if (anomaliesContainer) {
            if (anomalies && anomalies.length > 0) {
                anomaliesContainer.innerHTML = anomalies
                    .slice(-5)
                    .reverse()
                    .map(anomaly => `
                        <div class="p-3 border-l-4 ${this.getSeverityColor(anomaly.severity)} bg-gray-50 rounded-r-lg">
                            <div class="flex items-center justify-between mb-1">
                                <span class="text-sm font-medium text-gray-900">${anomaly.metric}</span>
                                <span class="text-xs text-gray-500">${new Date(anomaly.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <p class="text-xs text-gray-600">Value: ${anomaly.value.toFixed(2)} (Threshold: ${anomaly.threshold.toFixed(2)})</p>
                        </div>
                    `).join('');
            } else {
                anomaliesContainer.innerHTML = '<div class="text-gray-500 text-sm">No anomalies detected</div>';
            }
        }
    }
    
    updateCharts(analytics) {
        // Simple chart updates using CSS and data
        this.updatePerformanceTrendsChart(analytics.historical.performance);
        this.updateResourceDistributionChart(analytics.realTime.resources);
    }
    
    updatePerformanceTrendsChart(performanceData) {
        const chartContainer = document.getElementById('performance-trends-chart');
        if (!chartContainer || !performanceData || performanceData.length < 2) return;
        
        const recent = performanceData.slice(-10);
        const maxLoadTime = Math.max(...recent.map(p => p.performance.loadTime));
        
        chartContainer.innerHTML = `
            <div class="flex items-end justify-between h-full space-x-1">
                ${recent.map((point, index) => {
                    const height = (point.performance.loadTime / maxLoadTime) * 100;
                    return `
                        <div class="flex flex-col items-center flex-1">
                            <div class="w-full bg-blue-200 rounded-t transition-all duration-300" style="height: ${height}%"></div>
                            <div class="text-xs text-gray-500 mt-1">${index}</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    updateResourceDistributionChart(resources) {
        const chartContainer = document.getElementById('resource-distribution-chart');
        if (!chartContainer || !resources) return;
        
        const types = resources.types;
        const total = resources.total;
        
        chartContainer.innerHTML = `
            <div class="space-y-3">
                ${Object.entries(types).map(([type, size]) => {
                    const percentage = total > 0 ? (size / total) * 100 : 0;
                    const color = this.getResourceTypeColor(type);
                    return `
                        <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-2">
                                <div class="w-3 h-3 rounded-full ${color}"></div>
                                <span class="text-sm font-medium text-gray-700">${this.formatResourceType(type)}</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <div class="w-20 bg-gray-200 rounded-full h-2">
                                    <div class="h-2 rounded-full ${color}" style="width: ${percentage}%"></div>
                                </div>
                                <span class="text-xs text-gray-500">${(size / 1024).toFixed(1)}KB</span>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    // Helper methods
    formatPatternName(key) {
        return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
    }
    
    formatResourceType(type) {
        const types = {
            script: 'JavaScript',
            stylesheet: 'CSS',
            image: 'Images',
            font: 'Fonts',
            other: 'Other'
        };
        return types[type] || type;
    }
    
    getPriorityColor(priority) {
        const colors = {
            high: 'border-red-500 bg-red-50',
            medium: 'border-yellow-500 bg-yellow-50',
            low: 'border-green-500 bg-green-50'
        };
        return colors[priority] || 'border-gray-500 bg-gray-50';
    }
    
    getSeverityColor(severity) {
        const colors = {
            critical: 'border-red-500',
            warning: 'border-yellow-500',
            info: 'border-blue-500'
        };
        return colors[severity] || 'border-gray-500';
    }
    
    getResourceTypeColor(type) {
        const colors = {
            script: 'bg-blue-500',
            stylesheet: 'bg-green-500',
            image: 'bg-purple-500',
            font: 'bg-orange-500',
            other: 'bg-gray-500'
        };
        return colors[type] || 'bg-gray-500';
    }
    
    destroy() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        
        if (this.dashboard) {
            this.dashboard.remove();
        }
    }
}

// Initialize dashboard when monitor is available
window.AdvancedAnalyticsDashboard = AdvancedAnalyticsDashboard;

console.log('📊 Advanced Analytics Dashboard loaded');
