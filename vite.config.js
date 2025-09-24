import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig(({ command, mode }) => {
  const isProduction = mode === 'production'
  const isDevelopment = mode === 'development'
  
  return {
    root: '.',
    base: isProduction ? './' : '/',
    
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: isDevelopment,
      minify: isProduction ? 'terser' : false,
      cssMinify: isProduction,
      target: 'es2015',
      rollupOptions: {
        input: {
          main: './index.html'
        },
        output: {
          // Optimize chunk splitting for production
          manualChunks: undefined,
          // Optimize asset naming
          assetFileNames: isProduction ? 'assets/[name]-[hash][extname]' : 'assets/[name][extname]',
          chunkFileNames: isProduction ? 'assets/[name]-[hash].js' : 'assets/[name].js',
          entryFileNames: isProduction ? 'assets/[name]-[hash].js' : 'assets/[name].js'
        }
      },
      // Production optimizations
      terserOptions: isProduction ? {
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ['console.log', 'console.info', 'console.debug']
        },
        mangle: {
          safari10: true
        }
      } : undefined,
      // Chunk size warnings
      chunkSizeWarningLimit: 1000,
      // Build report
      reportCompressedSize: isProduction
    },
    
        server: {
          port: 3000,
          open: true,
          host: true,
          cors: true,
          headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
          }
        },
    
    preview: {
      port: 4173,
      host: true,
      open: true
    },
    
    optimizeDeps: {
      include: ['alpinejs'],
      exclude: []
    },
    
    // CSS optimization
    css: {
      devSourcemap: isDevelopment,
      postcss: './postcss.config.js'
    },
    
    // Environment variables
    define: {
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0'),
      __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
      __IS_PRODUCTION__: isProduction,
      __IS_DEVELOPMENT__: isDevelopment
    },
    
    // Plugin configuration for production
    plugins: isProduction ? [
      // Add any production-specific plugins here
    ] : [],
    
    // Resolve configuration
    resolve: {
      alias: {
        '@': resolve(__dirname, './'),
        '@src': resolve(__dirname, './src'),
        '@assets': resolve(__dirname, './assets')
      }
    },
    
    // Public directory
    publicDir: 'public',
    
    // Clear screen on dev server start
    clearScreen: false,
    
    // Log level
    logLevel: isProduction ? 'warn' : 'info'
  }
})
