const CACHE_NAME = 'gas-pwa-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Membiarkan semua permintaan rangkaian berjalan seperti biasa untuk Apps Script
  event.respondWith(fetch(event.request));
});