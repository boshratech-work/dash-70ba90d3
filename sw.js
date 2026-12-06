/* Offline cache for the Boshra Tech dashboard.
   Rule: with a connection the newest build always wins. The cache is only the
   offline fallback, so an old copy can never show while the phone is online. */
var CACHE = "bt-dash-v15";
var ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon-180.png",
  "./icons/favicon-64.png"
];
/* shell files that must never be served from cache while the network is up */
var SHELL = /(?:^|\/)(?:index\.html|app\.js|styles\.css|manifest\.webmanifest)$/;

function networkFirst(req, fallback) {
  return fetch(req, { cache: "no-cache" }).then(function (r) {
    if (r && r.ok) {
      var cp = r.clone();
      caches.open(CACHE).then(function (c) { c.put(req, cp); });
    }
    return r;
  }).catch(function () {
    return caches.match(req).then(function (hit) {
      return hit || caches.match(fallback || "./index.html");
    });
  });
}

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (u) {
        return c.add(new Request(u, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      var old = keys.filter(function (k) { return k !== CACHE; });
      return Promise.all(old.map(function (k) { return caches.delete(k); }))
        .then(function () { return self.clients.claim(); })
        .then(function () {
          /* an update, not a first install: pull open pages onto the new build */
          if (!old.length) return null;
          return self.clients.matchAll({ type: "window" }).then(function (cs) {
            cs.forEach(function (c) { try { c.navigate(c.url).catch(function () {}); } catch (err) {} });
          });
        });
    })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  // Reachability probe: always go to the network, never from cache.
  if (req.url.indexOf("probe=") !== -1) {
    e.respondWith(fetch(req).catch(function () { return new Response("", { status: 503 }); }));
    return;
  }

  // Navigations: newest page from the network, saved page only when offline.
  if (req.mode === "navigate") {
    e.respondWith(networkFirst(req, "./index.html"));
    return;
  }

  // Fresh data when online, the saved copy when not.
  if (/data\.js$/.test(req.url)) {
    e.respondWith(
      fetch(req).then(function (r) {
        if (r && r.ok) {
          var cp = r.clone();
          caches.open(CACHE).then(function (c) { c.put(req, cp); });
        }
        return r;
      }).catch(function () { return caches.match(req); })
    );
    return;
  }

  // App shell: newest code from the network, saved copy only when offline.
  if (SHELL.test(new URL(req.url).pathname)) {
    e.respondWith(networkFirst(req));
    return;
  }

  // Icons and everything else: cache first, fill the cache on a miss.
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (r) {
        if (r && r.ok) {
          var cp = r.clone();
          caches.open(CACHE).then(function (c) { c.put(req, cp); });
        }
        return r;
      });
    })
  );
});
