# Service workers

A service worker is an **event-driven script** that the browser runs separately from a page. It can intercept requests from pages it controls, serve cached responses offline, and handle events such as push notifications. The browser can stop it when idle and restart it for another event, so persist data that needs to survive in Cache Storage or IndexedDB.

<!-- slide -->

## What does registration cover?

~~~js
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/demo/sw.js')
    .catch(error => console.error(error))
}
~~~

Run this in a page on **HTTPS** or a trusted local origin such as `http://localhost`. The worker script must be same-origin. Its directory supplies the default scope, so this script can control pages under `/demo/` on that origin.

A resolved registration promise gives you the registration. Check `navigator.serviceWorker.controller` to see whether the current page is controlled.

<!-- slide -->

## What happens during install?

The browser fires `install` for the first worker and again for each new script version. **Precache** resources that version needs in this event.

Pass the precache promise to `event.waitUntil()`. The install stays pending until the promise settles. If it rejects, installation fails and an existing active worker can keep serving its clients.

<!-- slide -->

## Why does an installed update wait?

**Question.** Two tabs are controlled by version 1. Version 2 installs successfully. **One tab closes**. Which worker controls the remaining tab, and when can version 2 take over?

<!-- slide -->

## Solution for the two tabs

Version 1 keeps controlling the remaining tab. By default, **version 2 waits** until version 1 has no controlled clients, then enters activation. Use `activate` and `waitUntil()` for version cleanup or data migrations before functional events such as `fetch`.

`skipWaiting()` lets an installed update activate early. Existing pages may then run old page code alongside the new worker, so coordinate the switch with a reload or keep the versions compatible.

On the first install, an already open page usually gains a controller on its next navigation. Calling `clients.claim()` during activation can take control of eligible open pages immediately.

<!-- slide -->

## How do you choose a caching strategy?

- **Cache first.** Serve a cached response when present. Try the network on a miss. This fits versioned assets whose URLs change with their contents.
- **Network first.** Try the network, then use a cached response or offline page if the request fails. This fits pages where freshness matters.
- **Stale while revalidate.** Return a cached response immediately and refresh it in the background for the next request. This fits content that can briefly be stale.

Cache Storage holds request and response pairs your code manages. HTTP cache freshness rules still apply to normal `fetch()` calls. [Browser storage compared](/categories/browser/browser-storage)

<!-- slide -->

## Build an offline page

Serve `/demo/index.html`, `/demo/offline.html`, and `/demo/sw.js` from the same localhost server. The offline page should contain a visible message and work on its own. Register the worker from the index page using the earlier snippet.

How would you save the offline page during installation and display it only when a controlled, same-origin GET navigation **fails to reach the network**?

<!-- slide -->

## Solution for the offline page

Start `/demo/sw.js` by saving the fallback in a **versioned cache**.

~~~js
const CACHE = 'demo-offline-v1'
const OFFLINE = '/demo/offline.html'

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add(OFFLINE)))
})
~~~

The worker installs after the fallback is saved. If the file returns a 404, `cache.add()` rejects and that worker fails to install.

<!-- slide -->

## Serve the fallback on a failed navigation

Append this handler to the same worker.

~~~js
self.addEventListener('fetch', event => {
  const { request } = event
  if (request.mode !== 'navigate' || request.method !== 'GET') return
  if (new URL(request.url).origin !== self.location.origin) return

  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(CACHE)
    return (await cache.match(OFFLINE)) ?? Response.error()
  }))
})
~~~

`respondWith()` **supplies the response** for that navigation. A rejected fetch uses the fallback. An HTTP 404 resolves to a response and passes through.

<!-- slide -->

## What should you see in the browser?

Load the index online, wait for the worker to activate, then reload normally. Confirm that `navigator.serviceWorker.controller` is set. Switch DevTools to offline and reload again. The worker serves the offline message it saved during install.

When deploying version 2, use a new cache name and **delete only obsolete caches** owned by this worker during activation. Cache Storage can be shared by other parts of the origin. [Service worker lifecycle](https://web.dev/articles/service-worker-lifecycle)
