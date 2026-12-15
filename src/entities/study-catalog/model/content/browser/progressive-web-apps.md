# Progressive Web Apps (PWAs)

A **Progressive Web App** is a web app that can offer capabilities such as installation, **offline access**, and push notifications where the browser supports them. Users can still open it from a URL and use the core features the site provides.

PWAs are useful when people return often or need to keep working through unreliable connections. [MDN PWA overview](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

<!-- slide -->

## When is a PWA worth building?

- **Field inspections.** Save reports locally in poor coverage and sync later. Show which reports are pending.
- **News and transit.** Make saved articles or schedules available offline. Show when cached information was last updated.
- **Frequently used tools.** Give users a home-screen or desktop entry point. Use push for time-sensitive updates on supported platforms after the user grants permission.

A one-time signup page generally gets little value from installation or offline storage.

<!-- slide -->

## What makes a web app installable?

- A **web app manifest** describes how the app should launch and appear. Common fields include `name`, `icons`, `start_url`, and `display`. Link it from the document with `<link rel="manifest" href="/manifest.webmanifest">`.
- `display: standalone` asks the browser to launch the installed app in its own window without the usual browser interface.
- Serve the app over HTTPS. Browsers differ in their install criteria and how users install. A service worker is commonly used for offline behavior.

[MDN installability guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)

<!-- slide -->

## What are the pros and cons?

| Advantages | Costs and limits |
| --- | --- |
| Users can open a link, then **install** from a supported browser. | Installation UI, device APIs, and background features vary by platform. |
| Cached assets can speed up repeat visits and preserve selected offline flows. | Caches require versioning and can be evicted. Stale data needs a visible fallback or freshness indicator. |
| One web deployment can reach desktop and mobile browsers. | Open tabs can keep an old worker active while an update waits. Test upgrades across versions. |

An offline screen can keep the app usable, but actions such as submitting a payment still need server confirmation.

<!-- slide -->

## What should work without a connection?

An inspector opens a saved inspection, adds notes, and presses Submit in a basement. Separate the three kinds of data the app needs.

- A [service worker](/categories/browser/service-workers) can serve the app shell and a fallback for uncached pages.
- [IndexedDB](/categories/browser/browser-storage) can store the inspection, draft edits, and pending operations.
- The server confirms which reports it has accepted. Show the **last sync time** so the inspector knows how fresh the local copy is.

<!-- slide -->

## How can users submit reports offline?

**Question.** An inspector submits a report **offline** and later opens the app when connectivity returns. How do you avoid losing the report or submitting it twice?

<!-- slide -->

## Retry the same operation

Store the pending report and a **stable operation ID** in IndexedDB. Show it as pending, then retry when the app is online. Have the server deduplicate retries with the operation ID and mark the report synced after confirmation. Use background sync as an enhancement where supported, with retry on app open as a fallback.

[Background Synchronization API](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API)

<!-- slide -->

## What if the confirmation gets lost?

1. Submit a report, let the server save it, and **interrupt the response**.
2. Reload the app. Check that the pending report survives and still has its original operation ID.
3. Reconnect and retry. Verify that the server returns the original receipt and stores one report.
4. Confirm that the UI clears the pending state only after receiving that receipt.
