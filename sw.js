// Service Worker for Self-Optimizing App
// Adaptive caching strategies based on connection speed

const CACHE_NAME = 'self-optimizing-app-v1';
const STATIC_CACHE = 'static-cache-v1';
const DYNAMIC_CACHE = 'dynamic-cache-v1';
const IMAGE_CACHE = 'image-cache-v1';

// Cache strategies based on connection speed
const CACHE_STRATEGIES = {
    slow: {
        // Aggressive caching for slow connections
        cacheFirst: ['/', '/index.html', '/styles.css', '/app.js'],
        networkFirst: [],
        staleWhileRevalidate: ['/api/'],
        maxCacheSize: 50 * 1024 * 1024, // 50MB
        maxCacheAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        offlineFirst: true
    },
    medium: {
        // Balanced caching for medium connections
        cacheFirst: ['/', '/index.html', '/styles.css'],
        networkFirst: ['/app.js', '/api/'],
        staleWhileRevalidate: ['/images/'],
        maxCacheSize: 100 * 1024 * 1024, // 100MB
        maxCacheAge: 3 * 24 * 60 * 60 * 1000, // 3 days
        offlineFirst: false
    },
    fast: {
        // Network-first for fast connections
        cacheFirst: ['/'],
        networkFirst: ['/index.html', '/styles.css', '/app.js', '/api/'],
        staleWhileRevalidate: ['/images/', '/fonts/'],
        maxCacheSize: 200 * 1024 * 1024, // 200MB
        maxCacheAge: 24 * 60 * 60 * 1000, // 1 day
        offlineFirst: false
    }
};

let currentStrategy = 'medium'; // Default strategy

// In development (localhost), do not cache; just become active and bypass
const IS_LOCALHOST = self.location.hostname === 'localhost' || self.location.hostname.includes('127.0.0.1');

// Install event - cache essential resources (production only)
self.addEventListener('install', event => {
    console.log('Service Worker installing...');
    if (IS_LOCALHOST) {
        event.waitUntil(self.skipWaiting());
        return;
    }
    event.waitUntil((async () => {
        const cache = await caches.open(STATIC_CACHE);
        await cache.addAll(['/', '/index.html', '/styles.css', '/app.js']);
        console.log('Essential resources cached');
        await self.skipWaiting();
    })());
});

// Activate event - clean up old caches; also take control immediately
self.addEventListener('activate', event => {
    console.log('Service Worker activating...');
    event.waitUntil((async () => {
        if (IS_LOCALHOST) {
            // In dev: clear all caches to avoid stale resources
            const names = await caches.keys();
            await Promise.all(names.map(n => caches.delete(n)));
        } else {
            const cacheNames = await caches.keys();
            await Promise.all(cacheNames.map(cacheName => {
                if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE && cacheName !== IMAGE_CACHE) {
                    console.log('Deleting old cache:', cacheName);
                    return caches.delete(cacheName);
                }
            }));
        }
        console.log('Service Worker activated');
        await self.clients.claim();
    })());
});

// Fetch event - implement caching strategies
self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }
    
    // Skip chrome-extension and other non-http requests
    if (!url.protocol.startsWith('http')) {
        return;
    }
    // In dev, bypass SW for all requests; let network/Vite handle it
    if (IS_LOCALHOST) {
        return;
    }
    event.respondWith(handleRequest(request));
});

// Handle request based on caching strategy
async function handleRequest(request) {
    const url = new URL(request.url);
    const strategy = CACHE_STRATEGIES[currentStrategy];
    
    try {
        // Determine caching strategy based on URL pattern
        if (strategy.cacheFirst.some(pattern => url.pathname.includes(pattern))) {
            return await cacheFirst(request);
        } else if (strategy.networkFirst.some(pattern => url.pathname.includes(pattern))) {
            return await networkFirst(request);
        } else if (strategy.staleWhileRevalidate.some(pattern => url.pathname.includes(pattern))) {
            return await staleWhileRevalidate(request);
        } else {
            // Default to network first for unknown resources
            return await networkFirst(request);
        }
    } catch (error) {
        console.error('Request handling error:', error);
        return await getOfflineFallback(request);
    }
}

// Cache First strategy - check cache first, fallback to network
async function cacheFirst(request) {
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
        console.log('Cache first - serving from cache:', request.url);
        return cachedResponse;
    }
    
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            await cacheResponse(request, networkResponse);
        }
        return networkResponse;
    } catch (error) {
        console.log('Cache first - network failed, returning offline fallback');
        return await getOfflineFallback(request);
    }
}

// Network First strategy - try network first, fallback to cache
async function networkFirst(request) {
    try {
        const networkResponse = await fetch(request);
        if (networkResponse.ok) {
            await cacheResponse(request, networkResponse);
        }
        return networkResponse;
    } catch (error) {
        console.log('Network first - network failed, checking cache');
        const cachedResponse = await caches.match(request);
        
        if (cachedResponse) {
            return cachedResponse;
        }
        
        return await getOfflineFallback(request);
    }
}

// Stale While Revalidate strategy - serve cache immediately, update in background
async function staleWhileRevalidate(request) {
    const cachedResponse = await caches.match(request);
    
    // Always try to fetch from network in background
    const networkPromise = fetch(request)
        .then(networkResponse => {
            if (networkResponse.ok) {
                cacheResponse(request, networkResponse);
            }
            return networkResponse;
        })
        .catch(() => null);
    
    // Return cached response immediately if available
    if (cachedResponse) {
        console.log('Stale while revalidate - serving from cache:', request.url);
        return cachedResponse;
    }
    
    // If no cache, wait for network
    const networkResponse = await networkPromise;
    if (networkResponse) {
        return networkResponse;
    }
    
    return await getOfflineFallback(request);
}

// Cache response with size and age management
async function cacheResponse(request, response) {
    const strategy = CACHE_STRATEGIES[currentStrategy];
    const cache = await getAppropriateCache(request);
    
    // Check cache size limits
    if (await isCacheOverLimit(cache, strategy.maxCacheSize)) {
        await cleanOldCache(cache, strategy.maxCacheAge);
    }
    
    // Clone response before caching
    const responseToCache = response.clone();
    await cache.put(request, responseToCache);
    
    console.log('Cached response:', request.url);
}

// Get appropriate cache based on request type
async function getAppropriateCache(request) {
    const url = new URL(request.url);
    
    if (url.pathname.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) {
        return await caches.open(IMAGE_CACHE);
    } else {
        return await caches.open(DYNAMIC_CACHE);
    }
}

// Check if cache is over size limit
async function isCacheOverLimit(cache, maxSize) {
    const keys = await cache.keys();
    let totalSize = 0;
    
    for (const key of keys) {
        const response = await cache.match(key);
        if (response) {
            const blob = await response.blob();
            totalSize += blob.size;
        }
    }
    
    return totalSize > maxSize;
}

// Clean old cache entries
async function cleanOldCache(cache, maxAge) {
    const keys = await cache.keys();
    const now = Date.now();
    
    for (const key of keys) {
        const response = await cache.match(key);
        if (response) {
            const dateHeader = response.headers.get('date');
            if (dateHeader) {
                const responseDate = new Date(dateHeader).getTime();
                if (now - responseDate > maxAge) {
                    await cache.delete(key);
                    console.log('Cleaned old cache entry:', key.url);
                }
            }
        }
    }
}

// Get offline fallback response
async function getOfflineFallback(request) {
    const url = new URL(request.url);
    
    // Try to serve offline page for navigation requests
    if (request.mode === 'navigate') {
        const offlinePage = await caches.match('/index.html');
        if (offlinePage) {
            return offlinePage;
        }
    }
    
    // Try to serve cached version of the same resource
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
        return cachedResponse;
    }
    
    // Return a basic offline response
    return new Response(
        JSON.stringify({
            error: 'Offline',
            message: 'This resource is not available offline',
            url: request.url
        }),
        {
            status: 503,
            statusText: 'Service Unavailable',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );
}

// Message handling for strategy updates
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'UPDATE_STRATEGY') {
        const newStrategy = event.data.strategy;
        if (CACHE_STRATEGIES[newStrategy]) {
            currentStrategy = newStrategy;
            console.log('Service Worker strategy updated to:', newStrategy);
            
            // Notify all clients about strategy change
            self.clients.matchAll().then(clients => {
                clients.forEach(client => {
                    client.postMessage({
                        type: 'STRATEGY_UPDATED',
                        strategy: newStrategy
                    });
                });
            });
        }
    }
});

// Background sync for offline actions
self.addEventListener('sync', event => {
    if (event.tag === 'background-sync') {
        console.log('Background sync triggered');
        event.waitUntil(doBackgroundSync());
    }
});

// Perform background sync
async function doBackgroundSync() {
    try {
        // Implement background sync logic here
        console.log('Performing background sync...');
        
        // Example: sync offline form submissions
        // const offlineData = await getOfflineData();
        // await syncOfflineData(offlineData);
        
    } catch (error) {
        console.error('Background sync failed:', error);
    }
}

// Push notification handling
self.addEventListener('push', event => {
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body,
            icon: '/icon-192x192.png',
            badge: '/badge-72x72.png',
            vibrate: [100, 50, 100],
            data: {
                dateOfArrival: Date.now(),
                primaryKey: data.primaryKey
            },
            actions: [
                {
                    action: 'explore',
                    title: 'View Details',
                    icon: '/icon-192x192.png'
                },
                {
                    action: 'close',
                    title: 'Close',
                    icon: '/icon-192x192.png'
                }
            ]
        };
        
        event.waitUntil(
            self.registration.showNotification(data.title, options)
        );
    }
});

// Notification click handling
self.addEventListener('notificationclick', event => {
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

console.log('Service Worker loaded with strategy:', currentStrategy);
