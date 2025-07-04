self.addEventListener('install', function (event) {
    var CACHE_NAME = 'my-site-cache-v1';
    var urlsToCache = ['/'];
    event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
            console.log('Opened cache');
            return cache.addAll(urlsToCache);

        })
    )
})

self.addEventListener('activate', function (event) {
    console.log('Service Worker activating...');
}); 