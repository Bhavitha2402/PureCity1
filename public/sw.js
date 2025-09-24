// PureCity PWA Service Worker
const CACHE_NAME = 'waste-segregation-v1';
const urlsToCache = [
  '/',
  '/segregation',
  '/reporting', 
  '/marketplace',
  '/tracking',
  '/heatmap',
  '/chatbot',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve cached content when offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Background sync for offline reports
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Handle offline report submissions
      console.log('Background sync triggered')
    );
  }
});

// Push notifications for waste collection reminders
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'Waste collection reminder',
    icon: '/purecity.png',
    badge: '/purecity.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'Open App',
        icon: '/purecity.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/purecity.png'
      }
    ]
  };

  event.waitUntil(
    self.registration.showNotification('PureCity', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});