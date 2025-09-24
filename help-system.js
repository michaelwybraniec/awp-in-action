// Interactive Help System for Self-Optimizing Frontend App
// This module provides contextual help and user guidance

class HelpSystem {
    constructor(config = {}) {
        this.config = {
            enableTooltips: true,
            enableContextualHelp: true,
            enableGuidedTour: true,
            enableHelpPanel: true,
            enableKeyboardShortcuts: true,
            enableVoiceGuidance: false,
            ...config
        };
        
        this.helpPanel = null;
        this.tooltips = [];
        this.guidedTour = null;
        this.isVisible = false;
        this.currentStep = 0;
        
        this.helpContent = {
            gettingStarted: {
                title: "Getting Started",
                content: `
                    <h3>Welcome to the Self-Optimizing Frontend App!</h3>
                    <p>This app automatically adapts to your internet connection speed to provide the best possible experience.</p>
                    
                    <h4>Key Features:</h4>
                    <ul>
                        <li><strong>Automatic Optimization:</strong> Adapts to your connection speed</li>
                        <li><strong>Connection Status:</strong> Shows your current connection in the header</li>
                        <li><strong>Settings Panel:</strong> Customize your experience</li>
                        <li><strong>Accessibility:</strong> Full accessibility support</li>
                    </ul>
                    
                    <h4>Quick Start:</h4>
                    <ol>
                        <li>Check your connection status in the top-right corner</li>
                        <li>Explore the interface - it adapts automatically</li>
                        <li>Click the settings button (⚙️) to customize</li>
                        <li>Use the help button (❓) for more information</li>
                    </ol>
                `
            },
            
            connectionSpeed: {
                title: "Understanding Connection Speed",
                content: `
                    <h3>Connection Speed Indicators</h3>
                    <p>The app displays your current connection speed in the header:</p>
                    
                    <div class="speed-indicators">
                        <div class="speed-item">
                            <span class="speed-icon">🐌</span>
                            <strong>Slow 2G:</strong> Essential features only
                        </div>
                        <div class="speed-item">
                            <span class="speed-icon">🚶</span>
                            <strong>2G:</strong> Basic features
                        </div>
                        <div class="speed-item">
                            <span class="speed-icon">🚗</span>
                            <strong>3G:</strong> Core features
                        </div>
                        <div class="speed-item">
                            <span class="speed-icon">🚀</span>
                            <strong>4G:</strong> All features
                        </div>
                    </div>
                    
                    <h4>What Each Speed Means:</h4>
                    <ul>
                        <li><strong>Slow 2G/2G:</strong> Optimized for minimal data usage</li>
                        <li><strong>3G:</strong> Balanced performance and features</li>
                        <li><strong>4G+:</strong> Full-featured experience</li>
                    </ul>
                `
            },
            
            settings: {
                title: "Settings and Customization",
                content: `
                    <h3>Settings Panel</h3>
                    <p>Access comprehensive settings to customize your experience:</p>
                    
                    <h4>Optimization Settings:</h4>
                    <ul>
                        <li><strong>Auto Mode:</strong> Let the app decide (recommended)</li>
                        <li><strong>Manual Mode:</strong> Choose your own optimization level</li>
                        <li><strong>Connection Override:</strong> Force a specific connection speed</li>
                    </ul>
                    
                    <h4>Feature Controls:</h4>
                    <ul>
                        <li><strong>Code Splitting:</strong> Dynamic loading based on connection</li>
                        <li><strong>Lazy Loading:</strong> Load content only when needed</li>
                        <li><strong>Caching:</strong> Store content locally for faster access</li>
                        <li><strong>Service Worker:</strong> Enable offline functionality</li>
                    </ul>
                    
                    <h4>User Preferences:</h4>
                    <ul>
                        <li><strong>Show Feedback:</strong> Display optimization notifications</li>
                        <li><strong>Show Loading States:</strong> Display loading indicators</li>
                        <li><strong>Auto Optimize:</strong> Automatic optimization</li>
                        <li><strong>Remember Choice:</strong> Save preferences</li>
                    </ul>
                `
            },
            
            accessibility: {
                title: "Accessibility Features",
                content: `
                    <h3>Accessibility Support</h3>
                    <p>The app includes comprehensive accessibility support:</p>
                    
                    <h4>Visual Accessibility:</h4>
                    <ul>
                        <li><strong>High Contrast Mode:</strong> Enhanced contrast for better visibility</li>
                        <li><strong>Large Text:</strong> Increased text size options</li>
                        <li><strong>Color Blind Support:</strong> Alternative color schemes</li>
                        <li><strong>Reduced Motion:</strong> Minimize animations for sensitivity</li>
                    </ul>
                    
                    <h4>Navigation Accessibility:</h4>
                    <ul>
                        <li><strong>Keyboard Navigation:</strong> Full keyboard support</li>
                        <li><strong>Screen Reader:</strong> Optimized for screen readers</li>
                        <li><strong>Focus Indicators:</strong> Clear focus indicators</li>
                        <li><strong>Skip Links:</strong> Quick navigation options</li>
                    </ul>
                    
                    <h4>Keyboard Shortcuts:</h4>
                    <ul>
                        <li><strong>Ctrl+Shift+S:</strong> Open settings panel</li>
                        <li><strong>Ctrl+Shift+A:</strong> Open analytics dashboard</li>
                        <li><strong>Ctrl+Shift+H:</strong> Open help panel</li>
                        <li><strong>Escape:</strong> Close open panels</li>
                    </ul>
                `
            },
            
            troubleshooting: {
                title: "Troubleshooting",
                content: `
                    <h3>Common Issues and Solutions</h3>
                    
                    <h4>App Loads Slowly:</h4>
                    <ul>
                        <li>Check your connection speed indicator</li>
                        <li>Clear your browser cache</li>
                        <li>Try reducing optimization level in settings</li>
                        <li>Disable unnecessary features</li>
                    </ul>
                    
                    <h4>Features Not Working:</h4>
                    <ul>
                        <li>Check if your connection speed supports the feature</li>
                        <li>Try a different browser</li>
                        <li>Enable JavaScript in your browser</li>
                        <li>Check browser console for errors</li>
                    </ul>
                    
                    <h4>Settings Not Saving:</h4>
                    <ul>
                        <li>Enable browser storage/cookies</li>
                        <li>Exit private/incognito mode</li>
                        <li>Check browser privacy settings</li>
                        <li>Try a different browser</li>
                    </ul>
                    
                    <h4>Connection Speed Not Detected:</h4>
                    <ul>
                        <li>Use a modern browser (Chrome, Firefox, Safari, Edge)</li>
                        <li>Check network restrictions</li>
                        <li>Allow connection detection in browser settings</li>
                        <li>Manually set connection speed in settings</li>
                    </ul>
                `
            },
            
            keyboardShortcuts: {
                title: "Keyboard Shortcuts",
                content: `
                    <h3>Available Keyboard Shortcuts</h3>
                    
                    <div class="shortcuts-grid">
                        <div class="shortcut-item">
                            <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>
                            <span>Open settings panel</span>
                        </div>
                        <div class="shortcut-item">
                            <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>A</kbd>
                            <span>Open analytics dashboard</span>
                        </div>
                        <div class="shortcut-item">
                            <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd>
                            <span>Open help panel</span>
                        </div>
                        <div class="shortcut-item">
                            <kbd>Escape</kbd>
                            <span>Close open panels</span>
                        </div>
                        <div class="shortcut-item">
                            <kbd>Tab</kbd>
                            <span>Navigate between elements</span>
                        </div>
                        <div class="shortcut-item">
                            <kbd>Enter</kbd>
                            <span>Activate focused element</span>
                        </div>
                        <div class="shortcut-item">
                            <kbd>Space</kbd>
                            <span>Toggle checkboxes and buttons</span>
                        </div>
                        <div class="shortcut-item">
                            <kbd>Arrow Keys</kbd>
                            <span>Navigate within components</span>
                        </div>
                    </div>
                `
            }
        };
        
        this.init();
    }
    
    // Initialize help system
    init() {
        this.createHelpPanel();
        this.setupTooltips();
        this.setupKeyboardShortcuts();
        this.setupContextualHelp();
        
        // Make globally accessible
        window.helpSystem = this;
        
        console.log('Help system initialized');
    }
    
    // Create help panel
    createHelpPanel() {
        this.helpPanel = document.createElement('div');
        this.helpPanel.id = 'help-panel';
        this.helpPanel.innerHTML = `
            <div class="help-overlay">
                <div class="help-container">
                    <div class="help-header">
                        <h2>❓ Help & Support</h2>
                        <div class="help-controls">
                            <button class="help-close" onclick="window.helpSystem.hide()">×</button>
                        </div>
                    </div>
                    
                    <div class="help-content">
                        <div class="help-sidebar">
                            <nav class="help-nav">
                                <button class="help-nav-item active" data-section="gettingStarted">
                                    🚀 Getting Started
                                </button>
                                <button class="help-nav-item" data-section="connectionSpeed">
                                    📡 Connection Speed
                                </button>
                                <button class="help-nav-item" data-section="settings">
                                    ⚙️ Settings
                                </button>
                                <button class="help-nav-item" data-section="accessibility">
                                    ♿ Accessibility
                                </button>
                                <button class="help-nav-item" data-section="troubleshooting">
                                    🔧 Troubleshooting
                                </button>
                                <button class="help-nav-item" data-section="keyboardShortcuts">
                                    ⌨️ Keyboard Shortcuts
                                </button>
                            </nav>
                        </div>
                        
                        <div class="help-main">
                            <div class="help-section active" id="help-gettingStarted">
                                ${this.helpContent.gettingStarted.content}
                            </div>
                            <div class="help-section" id="help-connectionSpeed">
                                ${this.helpContent.connectionSpeed.content}
                            </div>
                            <div class="help-section" id="help-settings">
                                ${this.helpContent.settings.content}
                            </div>
                            <div class="help-section" id="help-accessibility">
                                ${this.helpContent.accessibility.content}
                            </div>
                            <div class="help-section" id="help-troubleshooting">
                                ${this.helpContent.troubleshooting.content}
                            </div>
                            <div class="help-section" id="help-keyboardShortcuts">
                                ${this.helpContent.keyboardShortcuts.content}
                            </div>
                        </div>
                    </div>
                    
                    <div class="help-footer">
                        <div class="help-actions">
                            <button class="help-action-btn" onclick="window.helpSystem.startGuidedTour()">
                                🎯 Take Guided Tour
                            </button>
                            <button class="help-action-btn" onclick="window.helpSystem.showTooltips()">
                                💡 Show Tooltips
                            </button>
                            <button class="help-action-btn" onclick="window.helpSystem.exportHelp()">
                                📤 Export Help
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add CSS styles
        this.addStyles();
        
        // Hide by default
        this.helpPanel.style.display = 'none';
        
        // Add to page
        document.body.appendChild(this.helpPanel);
        
        // Setup navigation
        this.setupHelpNavigation();
    }
    
    // Add CSS styles
    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            #help-panel {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10001;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            }
            
            .help-overlay {
                background: rgba(0, 0, 0, 0.8);
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            
            .help-container {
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
            
            .help-header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .help-header h2 {
                margin: 0;
                font-size: 24px;
                font-weight: 600;
            }
            
            .help-close {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                font-size: 20px;
                cursor: pointer;
                transition: background 0.2s;
            }
            
            .help-close:hover {
                background: rgba(255, 255, 255, 0.3);
            }
            
            .help-content {
                display: flex;
                flex: 1;
                overflow: hidden;
            }
            
            .help-sidebar {
                width: 250px;
                background: #f8f9fa;
                border-right: 1px solid #e9ecef;
                overflow-y: auto;
            }
            
            .help-nav {
                padding: 20px 0;
            }
            
            .help-nav-item {
                display: block;
                width: 100%;
                padding: 12px 20px;
                border: none;
                background: none;
                text-align: left;
                cursor: pointer;
                transition: background 0.2s;
                font-size: 14px;
                color: #333;
            }
            
            .help-nav-item:hover {
                background: #e9ecef;
            }
            
            .help-nav-item.active {
                background: #007bff;
                color: white;
            }
            
            .help-main {
                flex: 1;
                padding: 30px;
                overflow-y: auto;
            }
            
            .help-section {
                display: none;
            }
            
            .help-section.active {
                display: block;
            }
            
            .help-section h3 {
                margin-top: 0;
                color: #333;
                font-size: 24px;
            }
            
            .help-section h4 {
                color: #555;
                font-size: 18px;
                margin-top: 20px;
            }
            
            .help-section p {
                line-height: 1.6;
                color: #666;
            }
            
            .help-section ul, .help-section ol {
                line-height: 1.6;
                color: #666;
            }
            
            .speed-indicators {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
                margin: 20px 0;
            }
            
            .speed-item {
                background: #f8f9fa;
                padding: 15px;
                border-radius: 8px;
                border-left: 4px solid #007bff;
            }
            
            .speed-icon {
                font-size: 20px;
                margin-right: 10px;
            }
            
            .shortcuts-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 15px;
                margin: 20px 0;
            }
            
            .shortcut-item {
                display: flex;
                align-items: center;
                padding: 10px;
                background: #f8f9fa;
                border-radius: 6px;
            }
            
            .shortcut-item kbd {
                background: #333;
                color: white;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 12px;
                margin-right: 10px;
                font-family: monospace;
            }
            
            .help-footer {
                background: #f8f9fa;
                padding: 20px;
                border-top: 1px solid #e9ecef;
            }
            
            .help-actions {
                display: flex;
                gap: 10px;
                justify-content: center;
            }
            
            .help-action-btn {
                background: #007bff;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 6px;
                cursor: pointer;
                font-size: 14px;
                transition: background 0.2s;
            }
            
            .help-action-btn:hover {
                background: #0056b3;
            }
            
            .tooltip {
                position: absolute;
                background: #333;
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                z-index: 10000;
                max-width: 200px;
                pointer-events: none;
            }
            
            .tooltip::after {
                content: '';
                position: absolute;
                top: 100%;
                left: 50%;
                margin-left: -5px;
                border-width: 5px;
                border-style: solid;
                border-color: #333 transparent transparent transparent;
            }
            
            @media (max-width: 768px) {
                .help-container {
                    margin: 10px;
                    max-height: 95vh;
                }
                
                .help-content {
                    flex-direction: column;
                }
                
                .help-sidebar {
                    width: 100%;
                    max-height: 200px;
                }
                
                .help-nav {
                    display: flex;
                    overflow-x: auto;
                    padding: 10px 0;
                }
                
                .help-nav-item {
                    white-space: nowrap;
                    min-width: 120px;
                }
                
                .speed-indicators {
                    grid-template-columns: 1fr;
                }
                
                .shortcuts-grid {
                    grid-template-columns: 1fr;
                }
            }
        `;
        
        document.head.appendChild(style);
    }
    
    // Setup help navigation
    setupHelpNavigation() {
        const navItems = this.helpPanel.querySelectorAll('.help-nav-item');
        const sections = this.helpPanel.querySelectorAll('.help-section');
        
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const section = item.dataset.section;
                
                // Update active nav item
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
                
                // Update active section
                sections.forEach(sec => sec.classList.remove('active'));
                document.getElementById(`help-${section}`).classList.add('active');
            });
        });
    }
    
    // Setup tooltips
    setupTooltips() {
        if (!this.config.enableTooltips) return;
        
        // Add tooltips to key elements
        this.addTooltip('[data-help="connection-status"]', 'Click to see detailed connection information and optimization status');
        this.addTooltip('[data-help="settings"]', 'Click to open settings panel and customize your experience');
        this.addTooltip('[data-help="analytics"]', 'Click to open analytics dashboard and view performance metrics');
        this.addTooltip('[data-help="progressive-disclosure"]', 'Click to manually adjust UI complexity level');
        this.addTooltip('[data-help="help"]', 'Click to open help panel with comprehensive guidance');
    }
    
    // Add tooltip to element
    addTooltip(selector, text) {
        const element = document.querySelector(selector);
        if (!element) return;
        
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip';
        tooltip.textContent = text;
        tooltip.style.display = 'none';
        document.body.appendChild(tooltip);
        
        element.addEventListener('mouseenter', (e) => {
            const rect = element.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            tooltip.style.display = 'block';
        });
        
        element.addEventListener('mouseleave', () => {
            tooltip.style.display = 'none';
        });
        
        this.tooltips.push(tooltip);
    }
    
    // Setup keyboard shortcuts
    setupKeyboardShortcuts() {
        if (!this.config.enableKeyboardShortcuts) return;
        
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'H') {
                e.preventDefault();
                this.toggle();
            }
            
            if (e.key === 'Escape' && this.isVisible) {
                this.hide();
            }
        });
    }
    
    // Setup contextual help
    setupContextualHelp() {
        if (!this.config.enableContextualHelp) return;
        
        // Add contextual help to form elements
        const formElements = document.querySelectorAll('input, select, textarea');
        formElements.forEach(element => {
            if (element.hasAttribute('data-help')) {
                this.addContextualHelp(element);
            }
        });
    }
    
    // Add contextual help to element
    addContextualHelp(element) {
        const helpText = element.getAttribute('data-help');
        if (!helpText) return;
        
        const helpButton = document.createElement('button');
        helpButton.className = 'contextual-help';
        helpButton.textContent = '?';
        helpButton.title = helpText;
        helpButton.style.cssText = `
            position: absolute;
            right: 5px;
            top: 50%;
            transform: translateY(-50%);
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #007bff;
            color: white;
            border: none;
            font-size: 12px;
            cursor: pointer;
        `;
        
        // Position help button
        element.style.position = 'relative';
        element.parentNode.insertBefore(helpButton, element.nextSibling);
        
        helpButton.addEventListener('click', (e) => {
            e.preventDefault();
            this.showContextualHelp(helpText, element);
        });
    }
    
    // Show contextual help
    showContextualHelp(text, element) {
        const helpPopup = document.createElement('div');
        helpPopup.className = 'contextual-help-popup';
        helpPopup.innerHTML = `
            <div class="help-popup-content">
                <p>${text}</p>
                <button onclick="this.parentElement.parentElement.remove()">Close</button>
            </div>
        `;
        helpPopup.style.cssText = `
            position: absolute;
            background: #333;
            color: white;
            padding: 10px;
            border-radius: 6px;
            z-index: 10000;
            max-width: 250px;
        `;
        
        const rect = element.getBoundingClientRect();
        helpPopup.style.left = rect.left + 'px';
        helpPopup.style.top = rect.bottom + 5 + 'px';
        
        document.body.appendChild(helpPopup);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (helpPopup.parentNode) {
                helpPopup.remove();
            }
        }, 5000);
    }
    
    // Show help panel
    show() {
        this.isVisible = true;
        this.helpPanel.style.display = 'block';
    }
    
    // Hide help panel
    hide() {
        this.isVisible = false;
        this.helpPanel.style.display = 'none';
    }
    
    // Toggle help panel
    toggle() {
        if (this.isVisible) {
            this.hide();
        } else {
            this.show();
        }
    }
    
    // Show tooltips
    showTooltips() {
        this.tooltips.forEach(tooltip => {
            tooltip.style.display = 'block';
        });
        
        setTimeout(() => {
            this.tooltips.forEach(tooltip => {
                tooltip.style.display = 'none';
            });
        }, 3000);
    }
    
    // Start guided tour
    startGuidedTour() {
        if (!this.config.enableGuidedTour) return;
        
        this.guidedTour = {
            steps: [
                {
                    element: '[data-help="connection-status"]',
                    title: 'Connection Status',
                    content: 'This shows your current connection speed and optimization level.'
                },
                {
                    element: '[data-help="settings"]',
                    title: 'Settings Panel',
                    content: 'Click here to customize your experience and optimization preferences.'
                },
                {
                    element: '[data-help="analytics"]',
                    title: 'Analytics Dashboard',
                    content: 'View performance metrics and optimization effectiveness here.'
                },
                {
                    element: '[data-help="progressive-disclosure"]',
                    title: 'Progressive Disclosure',
                    content: 'Manually adjust the UI complexity level based on your preferences.'
                }
            ],
            currentStep: 0
        };
        
        this.showGuidedTourStep(0);
    }
    
    // Show guided tour step
    showGuidedTourStep(stepIndex) {
        if (!this.guidedTour || stepIndex >= this.guidedTour.steps.length) {
            this.endGuidedTour();
            return;
        }
        
        const step = this.guidedTour.steps[stepIndex];
        const element = document.querySelector(step.element);
        
        if (!element) {
            this.showGuidedTourStep(stepIndex + 1);
            return;
        }
        
        // Highlight element
        element.style.outline = '3px solid #007bff';
        element.style.outlineOffset = '2px';
        
        // Show step content
        const stepPopup = document.createElement('div');
        stepPopup.className = 'guided-tour-step';
        stepPopup.innerHTML = `
            <div class="tour-content">
                <h3>${step.title}</h3>
                <p>${step.content}</p>
                <div class="tour-actions">
                    <button onclick="window.helpSystem.showGuidedTourStep(${stepIndex - 1})" ${stepIndex === 0 ? 'disabled' : ''}>Previous</button>
                    <button onclick="window.helpSystem.showGuidedTourStep(${stepIndex + 1})">${stepIndex === this.guidedTour.steps.length - 1 ? 'Finish' : 'Next'}</button>
                </div>
            </div>
        `;
        stepPopup.style.cssText = `
            position: absolute;
            background: white;
            border: 2px solid #007bff;
            border-radius: 8px;
            padding: 20px;
            z-index: 10002;
            max-width: 300px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        `;
        
        const rect = element.getBoundingClientRect();
        stepPopup.style.left = rect.left + 'px';
        stepPopup.style.top = rect.bottom + 10 + 'px';
        
        document.body.appendChild(stepPopup);
        
        // Store reference for cleanup
        this.guidedTour.currentPopup = stepPopup;
    }
    
    // End guided tour
    endGuidedTour() {
        if (this.guidedTour) {
            // Remove highlights
            document.querySelectorAll('[style*="outline"]').forEach(el => {
                el.style.outline = '';
                el.style.outlineOffset = '';
            });
            
            // Remove popup
            if (this.guidedTour.currentPopup) {
                this.guidedTour.currentPopup.remove();
            }
            
            this.guidedTour = null;
        }
    }
    
    // Export help content
    exportHelp() {
        const helpData = {
            content: this.helpContent,
            timestamp: new Date().toISOString(),
            version: '1.0.0'
        };
        
        const blob = new Blob([JSON.stringify(helpData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `help-content-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
    
    // Get help content for specific topic
    getHelpContent(topic) {
        return this.helpContent[topic] || null;
    }
    
    // Update help content
    updateHelpContent(topic, content) {
        if (this.helpContent[topic]) {
            this.helpContent[topic] = content;
            
            // Update UI if panel is open
            if (this.isVisible) {
                const section = document.getElementById(`help-${topic}`);
                if (section) {
                    section.innerHTML = content.content;
                }
            }
        }
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HelpSystem;
} else {
    window.HelpSystem = HelpSystem;
}
