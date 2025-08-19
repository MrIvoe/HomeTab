// Service Worker for offline functionality
const CACHE_NAME = 'home-dashboard-v3';
const STATIC_CACHE = 'static-v3';
const DYNAMIC_CACHE = 'dynamic-v3';

const staticAssets = [
    '/',
    '/index.html',
    '/styles.css',
    '/script.js',
    '/favicon.svg'
];

const networkFirstUrls = [
    '/links.json'
];

// Install event
self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(STATIC_CACHE).then(cache => {
            return cache.addAll(staticAssets);
        })
    );
    self.skipWaiting();
});

// Fetch event with different strategies
self.addEventListener('fetch', function(event) {
    const { request } = event;
    
    // Network first for dynamic content
    if (networkFirstUrls.some(url => request.url.includes(url))) {
        event.respondWith(
            fetch(request)
                .then(response => {
                    const responseClone = response.clone();
                    caches.open(DYNAMIC_CACHE).then(cache => {
                        cache.put(request, responseClone);
                    });
                    return response;
                })
                .catch(() => caches.match(request))
        );
    } 
    // Cache first for static assets
    else {
        event.respondWith(
            caches.match(request).then(response => {
                return response || fetch(request).then(fetchResponse => {
                    const responseClone = fetchResponse.clone();
                    caches.open(DYNAMIC_CACHE).then(cache => {
                        cache.put(request, responseClone);
                    });
                    return fetchResponse;
                });
            })
        );
    }
});

// Activate event - cleanup old caches
self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});
