/*
 * Nexus portal service worker.
 *
 * Same-origin only. It never intercepts or caches cross-origin requests, and it
 * only handles portal-owned paths inside its scope (the portal shell, hashed
 * assets, static help pages, the Pagefind docs index and docs-search.json).
 * Studio apps that may share the origin are left to the network.
 *
 * Cache names carry the docs build id written to docs-search.json, so a new
 * build gets new caches and the old ones are pruned on activate.
 *
 * Plain JavaScript only: service workers are not transpiled by Vite.
 */
(function () {
  'use strict';

  var SHELL_PREFIX = 'nexus-portal-shell-';
  var DOCS_PREFIX = 'nexus-portal-docs-';
  var FALLBACK_BUILD_ID = 'unversioned';
  var PORTAL_ROUTES = [
    'studios',
    'documents',
    'learn',
    'about',
    'license',
    'feedback',
    'privacy',
    'changelog',
  ];

  function sanitizeBuildId(value) {
    return String(value || '')
      .trim()
      .replace(/[^a-zA-Z0-9._-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64);
  }

  async function fetchConfig(scope) {
    var configUrl = new URL('docs-search.json', scope).href;
    try {
      var response = await fetch(configUrl, { cache: 'no-store' });
      if (!response || !response.ok) {
        return { url: configUrl, response: null, buildId: null };
      }
      var copy = response.clone();
      var config = null;
      try {
        config = await response.json();
      } catch (error) {
        config = null;
      }
      var raw = config && config.buildId;
      var buildId = typeof raw === 'string' && raw.trim() ? sanitizeBuildId(raw) : '';
      return { url: configUrl, response: copy, buildId: buildId || null };
    } catch (error) {
      return { url: configUrl, response: null, buildId: null };
    }
  }

  async function resolveCurrentCaches() {
    var keys = await caches.keys();
    var docsKey = null;
    var shellKey = null;
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (key.indexOf(DOCS_PREFIX) === 0) docsKey = key;
      else if (key.indexOf(SHELL_PREFIX) === 0) shellKey = key;
    }
    if (docsKey && shellKey) {
      return { docsCache: docsKey, shellCache: shellKey };
    }
    var suffix = null;
    if (docsKey) suffix = docsKey.slice(DOCS_PREFIX.length);
    else if (shellKey) suffix = shellKey.slice(SHELL_PREFIX.length);
    if (!suffix) {
      var config = await fetchConfig(self.registration.scope);
      suffix = config.buildId || FALLBACK_BUILD_ID;
    }
    return {
      docsCache: DOCS_PREFIX + suffix,
      shellCache: SHELL_PREFIX + suffix,
    };
  }

  function isPortalAppRoute(relativePath) {
    var trimmed = String(relativePath || '').replace(/\/+$/, '');
    if (trimmed === '' || trimmed === 'index.html') return true;
    return PORTAL_ROUTES.indexOf(trimmed) !== -1;
  }

  function isHelpPath(relativePath) {
    return relativePath === 'help' || relativePath.indexOf('help/') === 0;
  }

  function isDocsPath(relativePath) {
    return (
      relativePath === 'docs-search.json' ||
      relativePath.indexOf('pagefind/') === 0 ||
      isHelpPath(relativePath)
    );
  }

  function isShellAssetPath(relativePath) {
    return relativePath.indexOf('assets/') === 0;
  }

  function isSafeRelativeAsset(path) {
    return (
      typeof path === 'string' &&
      path.length > 0 &&
      !/^[a-z][a-z0-9+.-]*:/i.test(path) &&
      path.indexOf('//') !== 0 &&
      path.split('/').indexOf('..') === -1
    );
  }

  function extractShellAssetUrls(html, shellUrl, scope) {
    var urls = [];
    var scopeUrl = new URL(scope);
    var re = /(?:src|href)\s*=\s*["']([^"']+)["']/gi;
    var match;
    while ((match = re.exec(html))) {
      var raw = match[1].trim();
      if (!raw || raw.charAt(0) === '#' || raw.indexOf('data:') === 0) continue;
      var assetUrl;
      try {
        assetUrl = new URL(raw, shellUrl);
      } catch (error) {
        continue;
      }
      if (assetUrl.origin !== scopeUrl.origin) continue;
      if (assetUrl.pathname.indexOf(scopeUrl.pathname) !== 0) continue;
      if (assetUrl.href === shellUrl) continue;
      if (urls.indexOf(assetUrl.href) === -1) urls.push(assetUrl.href);
    }
    return urls;
  }

  function offlineResponse(status) {
    return new Response('', { status: status, statusText: 'Offline' });
  }

  async function handleRequest(request, info) {
    var names = await resolveCurrentCaches();

    if (info.isDocs) {
      var docsCache = await caches.open(names.docsCache);
      var cachedDocs = await docsCache.match(request);
      if (!cachedDocs) {
        // Pagefind adds cache-busting queries (pagefind.js?v=<buildId>); a
        // precached file must still answer when the query differs.
        try {
          cachedDocs = await docsCache.match(request, { ignoreSearch: true });
        } catch (error) {
          cachedDocs = undefined;
        }
      }
      if (cachedDocs) return cachedDocs;
      try {
        var docsResponse = await fetch(request);
        if (docsResponse && docsResponse.ok) {
          try {
            await docsCache.put(request, docsResponse.clone());
          } catch (error) {
            // Storage can be full or blocked; still return the network response.
          }
        }
        return docsResponse;
      } catch (error) {
        return offlineResponse(503);
      }
    }

    if (info.isShellAsset) {
      var shellCache = await caches.open(names.shellCache);
      var cachedAsset = await shellCache.match(request);
      if (cachedAsset) return cachedAsset;
      try {
        var assetResponse = await fetch(request);
        if (assetResponse && assetResponse.ok) {
          try {
            await shellCache.put(request, assetResponse.clone());
          } catch (error) {
            // Storage can be full or blocked; still return the network response.
          }
        }
        return assetResponse;
      } catch (error) {
        return offlineResponse(503);
      }
    }

    // Portal app navigation: network first so a deploy is picked up, cached
    // shell index as the offline fallback for every client-side route.
    try {
      return await fetch(request);
    } catch (error) {
      var fallbackCache = await caches.open(names.shellCache);
      var shellUrl = new URL('./', self.registration.scope).href;
      var shell = await fallbackCache.match(shellUrl);
      if (shell) return shell;
      return new Response('<!doctype html><title>Offline</title><p>Offline</p>', {
        status: 503,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }
  }

  self.addEventListener('install', function (event) {
    event.waitUntil(
      (async function () {
        var scope = self.registration.scope;
        var config = await fetchConfig(scope);
        var buildId = config.buildId || FALLBACK_BUILD_ID;
        var docsCacheName = DOCS_PREFIX + buildId;
        var shellCacheName = SHELL_PREFIX + buildId;

        if (config.response) {
          try {
            var docsCache = await caches.open(docsCacheName);
            await docsCache.put(config.url, config.response.clone());
          } catch (error) {
            // Cache creation can fail in private mode; keep installing.
          }
        }

        var configData = null;
        if (config.response) {
          try {
            configData = await config.response.clone().json();
          } catch (error) {
            configData = null;
          }
        }
        if (configData && Array.isArray(configData.assets)) {
          var docsAssetCache = await caches.open(docsCacheName);
          for (var a = 0; a < configData.assets.length; a++) {
            var rel = configData.assets[a];
            if (!isSafeRelativeAsset(rel)) continue;
            var assetUrl = new URL(rel, scope).href;
            try {
              if (await docsAssetCache.match(assetUrl)) continue;
              var docsAssetResponse = await fetch(assetUrl, { cache: 'reload' });
              if (docsAssetResponse && docsAssetResponse.ok) {
                await docsAssetCache.put(assetUrl, docsAssetResponse.clone());
              }
            } catch (error) {
              // A missing docs asset must not fail the whole install.
            }
          }
        }

        if (configData && Array.isArray(configData.shellAssets)) {
          var shellAssetCache = await caches.open(shellCacheName);
          for (var b = 0; b < configData.shellAssets.length; b++) {
            var shellRel = configData.shellAssets[b];
            if (!isSafeRelativeAsset(shellRel)) continue;
            var builtUrl = new URL(shellRel, scope).href;
            try {
              if (await shellAssetCache.match(builtUrl)) continue;
              var builtResponse = await fetch(builtUrl, { cache: 'reload' });
              if (builtResponse && builtResponse.ok) {
                await shellAssetCache.put(builtUrl, builtResponse.clone());
              }
            } catch (error) {
              // A missing chunk must not fail the whole install.
            }
          }
        }

        var shellUrl = new URL('./', scope).href;
        try {
          var shellResponse = await fetch(shellUrl, { cache: 'reload' });
          if (shellResponse && shellResponse.ok) {
            var shellCache = await caches.open(shellCacheName);
            await shellCache.put(shellUrl, shellResponse.clone());
            var shellHtml = '';
            try {
              shellHtml = await shellResponse.clone().text();
            } catch (error) {
              shellHtml = '';
            }
            var shellAssetUrls = extractShellAssetUrls(shellHtml, shellUrl, scope);
            for (var s = 0; s < shellAssetUrls.length; s++) {
              var shellAssetUrl = shellAssetUrls[s];
              try {
                if (await shellCache.match(shellAssetUrl)) continue;
                var shellAssetResponse = await fetch(shellAssetUrl, { cache: 'reload' });
                if (shellAssetResponse && shellAssetResponse.ok) {
                  await shellCache.put(shellAssetUrl, shellAssetResponse.clone());
                }
              } catch (error) {
                // Runtime caching still picks the asset up on the next online visit.
              }
            }
          }
        } catch (error) {
          // Installing offline is allowed; navigation falls back to the network.
        }

        await self.skipWaiting();
      })(),
    );
  });

  self.addEventListener('activate', function (event) {
    event.waitUntil(
      (async function () {
        var config = await fetchConfig(self.registration.scope);
        if (config.buildId) {
          var keepDocs = DOCS_PREFIX + config.buildId;
          var keepShell = SHELL_PREFIX + config.buildId;
          var keys = await caches.keys();
          for (var i = 0; i < keys.length; i++) {
            var key = keys[i];
            var isOurs =
              key.indexOf(DOCS_PREFIX) === 0 || key.indexOf(SHELL_PREFIX) === 0;
            if (isOurs && key !== keepDocs && key !== keepShell) {
              try {
                await caches.delete(key);
              } catch (error) {
                // A cache that cannot be removed now is retried on the next activate.
              }
            }
          }
        }
        await self.clients.claim();
      })(),
    );
  });

  self.addEventListener('fetch', function (event) {
    var request = event.request;
    if (!request || request.method !== 'GET') return;
    if (request.headers && typeof request.headers.has === 'function' && request.headers.has('range')) {
      return;
    }

    var url;
    try {
      url = new URL(request.url);
    } catch (error) {
      return;
    }
    // Same-origin only: cross-origin requests are never intercepted or cached.
    if (url.origin !== self.location.origin) return;
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

    var scopeUrl = new URL(self.registration.scope);
    if (url.pathname.indexOf(scopeUrl.pathname) !== 0) return;
    var relativePath = url.pathname.slice(scopeUrl.pathname.length);

    var navigation = request.mode === 'navigate';
    var help = navigation && isHelpPath(relativePath);
    var docs = isDocsPath(relativePath);
    var shellAsset = isShellAssetPath(relativePath);
    var portalNavigation = navigation && help;
    var portalApp = navigation && !help && isPortalAppRoute(relativePath);

    if (!docs && !shellAsset && !portalNavigation && !portalApp) return;

    var info = {
      isDocs: docs,
      isShellAsset: shellAsset && !docs,
      isNavigation: navigation,
    };
    event.respondWith(handleRequest(request, info));
  });
})();
