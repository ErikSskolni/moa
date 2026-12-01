const CACHE_NAME = "hadej-cislo-v1";
const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./manifest.json",
    "./icon.svg"
];

// Při instalaci uložíme základní soubory do cache.
self.addEventListener("install", function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
    self.skipWaiting();
});

// Při požadavku nejdřív zkusíme cache, potom síť.
self.addEventListener("fetch", function (event) {
    event.respondWith(
        caches.match(event.request).then(function (cachedFile) {
            return cachedFile || fetch(event.request);
        })
    );
});

// Aktivní nová verze odstraní staré cache.
self.addEventListener("activate", function (event) {
    event.waitUntil(
        caches.keys().then(function (cacheNames) {
            return Promise.all(
                cacheNames
                    .filter(function (name) { return name !== CACHE_NAME; })
                    .map(function (name) { return caches.delete(name); })
            );
        })
    );
    self.clients.claim();
});
