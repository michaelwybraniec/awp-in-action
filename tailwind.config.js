/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app.js"
  ],
  theme: {
    extend: {
      colors: {
        // Custom colors for connection status
        'connection-slow': '#ef4444',
        'connection-medium': '#f59e0b', 
        'connection-fast': '#10b981',
        'connection-unknown': '#6b7280'
      },
      animation: {
        // Optimized animations for different connection speeds
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-medium': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-fast': 'pulse 0.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'bounce-medium': 'bounce 1s infinite',
        'bounce-fast': 'bounce 0.5s infinite'
      },
      transitionDuration: {
        // Different transition speeds based on connection
        'slow': '1000ms',
        'medium': '300ms', 
        'fast': '150ms'
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    // Custom plugin for connection-based optimizations
    function({ addUtilities, theme }) {
      const newUtilities = {
        '.optimization-slow': {
          'animation-duration': '0.1s',
          'transition-duration': '0.1s',
          'will-change': 'auto'
        },
        '.optimization-medium': {
          'animation-duration': '0.3s',
          'transition-duration': '0.3s',
          'will-change': 'transform, opacity'
        },
        '.optimization-fast': {
          'animation-duration': '0.5s',
          'transition-duration': '0.15s',
          'will-change': 'transform, opacity, filter'
        },
        '.no-animations': {
          'animation': 'none !important',
          'transition': 'none !important'
        },
        '.no-effects': {
          'filter': 'none !important',
          'backdrop-filter': 'none !important',
          'box-shadow': 'none !important'
        }
      }
      addUtilities(newUtilities)
    }
  ],
}
