# Browser storage compared

Cookies, `sessionStorage`, `localStorage`, and IndexedDB solve different problems. Choose based on **who needs the data**, **how long it should last**, and how the app will read and update it.

<!-- slide -->

## Which storage lasts how long?

| Storage | Scope | Typical lifetime |
| --- | --- | --- |
| Cookies | Host or domain and path rules | Until the browser session ends or the cookie expires |
| `sessionStorage` | Origin and tab | Survives reloads within the page session |
| `localStorage` | Origin, **shared across eligible tabs** | Survives closing and reopening the browser |
| IndexedDB | Origin, shared across eligible tabs | Survives closing and reopening the browser |

A browser can restore session cookies and tab sessions. Clearing site data, private browsing, and storage policies can change what persists.

<!-- slide -->

## Which storage fits the data?

| Storage | Data and access | Typical use |
| --- | --- | --- |
| Cookies | Small strings. Sent on eligible HTTP requests. | Server session ID |
| `sessionStorage` | String pairs. Synchronous JavaScript API. | Tab-specific wizard state |
| `localStorage` | String pairs. Synchronous JavaScript API. | Theme preference |
| IndexedDB | Structured records and blobs. Async transactions and indexes. | Offline drafts and cached records |

Cookies usually allow around 4 KiB per cookie. Web Storage has a small quota, typically measured in MiB. IndexedDB uses a larger browser-managed quota. **Only cookies travel automatically** with HTTP requests. [Storage quotas and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)

<!-- slide -->

## How does a cookie relate to a server session?

**Question.** An app should recognize a signed-in user on the next HTTPS request. What goes in the browser, and what stays on the server?

**Solution.** The server creates a session record and sends an **opaque ID** in a cookie. The browser sends the ID on eligible requests. The server looks up the session, checks its expiry, and authorizes the operation.

~~~http
Set-Cookie: __Host-session=opaque-id; Path=/; Secure; HttpOnly; SameSite=Lax
~~~

`Secure` limits transmission to secure connections. `HttpOnly` keeps the value out of JavaScript. `SameSite=Lax` limits cross-site sending. The `__Host-` prefix requires `Secure`, `Path=/`, and a host-only cookie. Add `Max-Age` or `Expires` for a persistent cookie. The server controls session expiry and invalidation independently. [Set-Cookie reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)

<!-- slide -->

## Choose between sessionStorage and localStorage

**Question.** Keep checkout progress through a reload in the **same tab**, and keep the **theme preference** when the browser opens tomorrow.

~~~js
sessionStorage.setItem('checkoutStep', '2')
localStorage.setItem('preferences', JSON.stringify({ theme: 'dark' }))

const step = Number(sessionStorage.getItem('checkoutStep') ?? '1')
const saved = localStorage.getItem('preferences')
const preferences = saved ? JSON.parse(saved) : { theme: 'light' }
~~~

The current tab reads step `2` after reload. A fresh same-origin tab opened independently starts at step `1` and reads the `dark` theme. Web Storage values are strings, so objects need serialization. [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)

<!-- slide -->

## How do tabs share changes?

An eligible same-origin tab can read the same `localStorage`. A `storage` event tells **other documents** that share the storage area about a write. The document that makes the change updates its own UI directly.

`sessionStorage` belongs to a tab's page session. A tab with an opener can start with a copy, then each tab's changes stay separate. Browser storage partitioning can further restrict sharing when a site is embedded. [Storage event](https://developer.mozilla.org/en-US/docs/Web/API/Window/storage_event) · [sessionStorage reference](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)

<!-- slide -->

## When does IndexedDB fit?

**Question.** An offline editor needs to store many drafts, fetch one by ID, and later list drafts by status. How would you model it?

**Solution.** Use an **object store** keyed by draft ID and an **index for status**. IndexedDB stores structured records directly. Its async API can read matching records without parsing a single JSON blob for the entire collection.

<!-- slide -->

## IndexedDB example with schema setup

~~~js
const db = await new Promise((resolve, reject) => {
  const request = indexedDB.open('offline-editor', 1)

  request.onupgradeneeded = () => {
    const drafts = request.result.createObjectStore('drafts', { keyPath: 'id' })
    drafts.createIndex('byStatus', 'status')
  }

  request.onsuccess = () => resolve(request.result)
  request.onerror = () => reject(request.error)
})
~~~

In a browser module on a fresh origin, opening version 1 creates the store and index. Opening the same version later reuses the schema. Increase the version to apply a **schema migration**.

<!-- slide -->

## IndexedDB example with a transaction

~~~js
await new Promise((resolve, reject) => {
  const write = db.transaction('drafts', 'readwrite')
  write.oncomplete = () => resolve()
  write.onabort = () => reject(write.error)
  write.objectStore('drafts').put({ id: 1, title: 'Notes', status: 'pending' })
})

const read = db.transaction('drafts', 'readonly')
const pending = read.objectStore('drafts').index('byStatus').getAll('pending')
pending.onsuccess = () => console.log(pending.result.map((draft) => draft.title))
~~~

The write waits for the **transaction to complete**. On the first run, the index query logs `['Notes']`. The ID is the primary key and the index finds records by status. [Using IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB)

<!-- slide -->

## What should you account for in production?

- **Script access.** Same-origin JavaScript can read Web Storage and IndexedDB, including code injected through XSS. `HttpOnly` keeps a session ID out of script access, while the browser can still attach the cookie to requests.
- **Request security.** Check authorization server-side and protect state-changing cookie-authenticated requests against CSRF.
- **Data loss.** Handle quota failures. Treat offline storage as local data that the user or browser can clear. Sync drafts that must survive device loss.

[Related deck on browser security](/categories/security/cors-and-browser-security)
