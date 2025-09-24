// Premium Grid Components - Reusable Container System
// This file contains reusable grid components for the intelligent grid system

// Grid Item Component Factory
class GridItemComponent {
    constructor(config) {
        this.config = {
            id: config.id || `grid-item-${Date.now()}`,
            title: config.title || 'Grid Item',
            description: config.description || 'A premium grid item component',
            icon: config.icon || '📦',
            variant: config.variant || 'primary',
            metrics: config.metrics || {},
            actions: config.actions || [],
            ...config
        };
    }

    // Generate HTML for grid item
    generateHTML() {
        const variantClass = `grid-item-${this.config.variant}`;
        const metricsHTML = this.generateMetricsHTML();
        const actionsHTML = this.generateActionsHTML();

        return `
            <div class="premium-grid-item ${variantClass}" 
                 data-id="${this.config.id}"
                 x-transition:enter="transition ease-out duration-500"
                 x-transition:enter-start="opacity-0 transform translate-y-4"
                 x-transition:enter-end="opacity-100 transform translate-y-0">
                <div class="grid-item-content">
                    <div class="grid-item-header">
                        <div class="grid-item-icon">${this.config.icon}</div>
                        <h3 class="grid-item-title">${this.config.title}</h3>
                        <p class="grid-item-description">${this.config.description}</p>
                    </div>
                    <div class="grid-item-footer">
                        ${metricsHTML}
                        ${actionsHTML}
                    </div>
                </div>
            </div>
        `;
    }

    // Generate metrics HTML
    generateMetricsHTML() {
        if (!this.config.metrics || Object.keys(this.config.metrics).length === 0) {
            return '';
        }

        return Object.entries(this.config.metrics).map(([label, value]) => `
            <div class="grid-item-metric">
                <span class="metric-label">${label}</span>
                <span class="metric-value">${value}</span>
            </div>
        `).join('');
    }

    // Generate actions HTML
    generateActionsHTML() {
        if (!this.config.actions || this.config.actions.length === 0) {
            return '';
        }

        return this.config.actions.map(action => `
            <a href="${action.href || '#'}" 
               class="premium-btn"
               ${action.onclick ? `@click="${action.onclick}"` : ''}>
                ${action.text}
            </a>
        `).join('');
    }

    // Update metrics dynamically
    updateMetrics(newMetrics) {
        this.config.metrics = { ...this.config.metrics, ...newMetrics };
        const element = document.querySelector(`[data-id="${this.config.id}"]`);
        if (element) {
            const footer = element.querySelector('.grid-item-footer');
            const metricsHTML = this.generateMetricsHTML();
            const actionsHTML = this.generateActionsHTML();
            footer.innerHTML = metricsHTML + actionsHTML;
        }
    }
}

// Intelligent Grid Container Component
class IntelligentGridContainer {
    constructor(containerId, options = {}) {
        this.containerId = containerId;
        this.options = {
            mode: 'auto', // 'auto', '3x3', 'custom'
            gap: '1.5rem',
            minItemWidth: '300px',
            maxColumns: 3,
            responsive: true,
            animations: true,
            ...options
        };
        this.items = [];
        this.container = null;
    }

    // Initialize the grid container
    init() {
        this.container = document.getElementById(this.containerId);
        if (!this.container) {
            console.error(`Container with id "${this.containerId}" not found`);
            return;
        }

        this.applyGridStyles();
        this.setupEventListeners();
        console.log(`Intelligent Grid Container initialized: ${this.containerId}`);
    }

    // Apply grid styles based on mode
    applyGridStyles() {
        const { mode, gap, minItemWidth, maxColumns } = this.options;
        
        let gridTemplate = '';
        
        switch (mode) {
            case '3x3':
                gridTemplate = `
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    grid-template-rows: repeat(3, 1fr);
                    gap: ${gap};
                    min-height: 600px;
                `;
                break;
            case 'custom':
                gridTemplate = `
                    display: grid;
                    grid-template-columns: repeat(${maxColumns}, 1fr);
                    gap: ${gap};
                `;
                break;
            case 'auto':
            default:
                gridTemplate = `
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(${minItemWidth}, 1fr));
                    gap: ${gap};
                `;
                break;
        }

        // Add responsive behavior
        if (this.options.responsive) {
            gridTemplate += `
                @media (max-width: 1200px) {
                    grid-template-columns: repeat(2, 1fr);
                }
                @media (max-width: 768px) {
                    grid-template-columns: 1fr;
                }
            `;
        }

        this.container.style.cssText = gridTemplate;
        this.container.classList.add('intelligent-grid');
        
        if (mode === '3x3') {
            this.container.classList.add('grid-3x3');
        }
    }

    // Add item to grid
    addItem(itemConfig) {
        const item = new GridItemComponent(itemConfig);
        this.items.push(item);
        
        if (this.container) {
            this.container.insertAdjacentHTML('beforeend', item.generateHTML());
        }
        
        return item;
    }

    // Remove item from grid
    removeItem(itemId) {
        const itemIndex = this.items.findIndex(item => item.config.id === itemId);
        if (itemIndex !== -1) {
            this.items.splice(itemIndex, 1);
        }
        
        const element = document.querySelector(`[data-id="${itemId}"]`);
        if (element) {
            element.remove();
        }
    }

    // Update grid mode
    setMode(mode) {
        this.options.mode = mode;
        this.applyGridStyles();
        console.log(`Grid mode changed to: ${mode}`);
    }

    // Shuffle items
    shuffleItems() {
        if (!this.container) return;
        
        const items = Array.from(this.container.children);
        
        // Fisher-Yates shuffle
        for (let i = items.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            this.container.insertBefore(items[j], items[i]);
        }
        
        console.log('Grid items shuffled');
    }

    // Setup event listeners
    setupEventListeners() {
        // Listen for window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Listen for connection changes
        if (navigator.connection) {
            navigator.connection.addEventListener('change', () => {
                this.handleConnectionChange();
            });
        }
    }

    // Handle window resize
    handleResize() {
        // Recalculate grid if needed
        if (this.options.responsive) {
            this.applyGridStyles();
        }
    }

    // Handle connection change
    handleConnectionChange() {
        const connection = navigator.connection;
        if (connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g') {
            // Disable animations for slow connections
            this.container.classList.add('optimization-slow');
        } else if (connection.effectiveType === '4g') {
            // Enable full animations for fast connections
            this.container.classList.add('optimization-fast');
        } else {
            // Medium connection - balanced approach
            this.container.classList.add('optimization-medium');
        }
    }
}

// Premium Grid Item Presets
const GridItemPresets = {
    performance: {
        title: 'Performance',
        description: 'Optimized for speed and efficiency with intelligent caching and lazy loading.',
        icon: '🚀',
        variant: 'primary',
        metrics: {
            'Load Time': '1.2s',
            'Score': '98/100'
        },
        actions: [
            { text: 'View Details', href: '#performance' }
        ]
    },

    design: {
        title: 'Design System',
        description: 'Premium UI components with consistent styling and modern design patterns.',
        icon: '🎨',
        variant: 'secondary',
        metrics: {
            'Components': '50+',
            'Themes': '12'
        },
        actions: [
            { text: 'Explore', href: '#design' }
        ]
    },

    responsive: {
        title: 'Responsive',
        description: 'Intelligent grid that adapts to any screen size with fluid layouts.',
        icon: '📱',
        variant: 'success',
        metrics: {
            'Breakpoints': '5',
            'Devices': 'All'
        },
        actions: [
            { text: 'Test', href: '#responsive' }
        ]
    },

    speed: {
        title: 'Speed',
        description: 'Lightning-fast rendering with optimized CSS and minimal JavaScript.',
        icon: '⚡',
        variant: 'warning',
        metrics: {
            'FPS': '60',
            'Memory': '45MB'
        },
        actions: [
            { text: 'Monitor', href: '#speed' }
        ]
    },

    customizable: {
        title: 'Customizable',
        description: 'Easy to customize with CSS variables and flexible configuration options.',
        icon: '🔧',
        variant: 'info',
        metrics: {
            'Options': '25+',
            'Variants': '8'
        },
        actions: [
            { text: 'Configure', href: '#customize' }
        ]
    },

    darkMode: {
        title: 'Dark Mode',
        description: 'Beautiful dark theme with smooth transitions and eye-friendly colors.',
        icon: '🌙',
        variant: 'dark',
        metrics: {
            'Themes': '3',
            'Auto': 'On'
        },
        actions: [
            { text: 'Toggle', href: '#dark-mode' }
        ]
    },

    analytics: {
        title: 'Analytics',
        description: 'Real-time analytics and performance monitoring with detailed insights.',
        icon: '📊',
        variant: 'primary',
        metrics: {
            'Users': '1.2K',
            'Sessions': '5.8K'
        },
        actions: [
            { text: 'View Report', href: '#analytics' }
        ]
    },

    security: {
        title: 'Security',
        description: 'Enterprise-grade security with encryption and secure authentication.',
        icon: '🔒',
        variant: 'secondary',
        metrics: {
            'Encryption': 'AES-256',
            'Compliance': 'GDPR'
        },
        actions: [
            { text: 'Security', href: '#security' }
        ]
    },

    support: {
        title: 'Support',
        description: '24/7 customer support with live chat and comprehensive documentation.',
        icon: '💬',
        variant: 'success',
        metrics: {
            'Response': '< 1min',
            'Satisfaction': '99%'
        },
        actions: [
            { text: 'Contact', href: '#support' }
        ]
    }
};

// Grid Component Manager
class GridComponentManager {
    constructor() {
        this.containers = new Map();
        this.presets = GridItemPresets;
    }

    // Create a new grid container
    createContainer(containerId, options = {}) {
        const container = new IntelligentGridContainer(containerId, options);
        container.init();
        this.containers.set(containerId, container);
        return container;
    }

    // Get existing container
    getContainer(containerId) {
        return this.containers.get(containerId);
    }

    // Add preset item to container
    addPresetItem(containerId, presetName, customConfig = {}) {
        const container = this.getContainer(containerId);
        if (!container) {
            console.error(`Container "${containerId}" not found`);
            return null;
        }

        const preset = this.presets[presetName];
        if (!preset) {
            console.error(`Preset "${presetName}" not found`);
            return null;
        }

        const config = { ...preset, ...customConfig };
        return container.addItem(config);
    }

    // Create a complete 3x3 grid with presets
    create3x3Grid(containerId, customItems = {}) {
        const container = this.createContainer(containerId, { mode: '3x3' });
        
        const defaultItems = [
            'performance', 'design', 'responsive',
            'speed', 'customizable', 'darkMode',
            'analytics', 'security', 'support'
        ];

        defaultItems.forEach((presetName, index) => {
            const customConfig = customItems[presetName] || {};
            container.addItem({ ...this.presets[presetName], ...customConfig });
        });

        return container;
    }

    // Update all containers for connection changes
    updateForConnection(connectionLevel) {
        this.containers.forEach(container => {
            container.container.classList.remove('optimization-slow', 'optimization-medium', 'optimization-fast');
            container.container.classList.add(`optimization-${connectionLevel}`);
        });
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GridItemComponent,
        IntelligentGridContainer,
        GridItemPresets,
        GridComponentManager
    };
}

// Global access for browser usage
if (typeof window !== 'undefined') {
    window.GridComponents = {
        GridItemComponent,
        IntelligentGridContainer,
        GridItemPresets,
        GridComponentManager
    };
}
