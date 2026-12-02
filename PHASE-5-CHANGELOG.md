# RAZH STORE — Phase 5 Changelog

## Buyer experience
- Added local favorites per browser/device. Favorites are not synced across devices or accounts.
- Added favorites-only filter and count.
- Added PWA manifest, SVG app icon, and service worker for basic app installation/offline shell.
- Service worker caches only the app shell and QRIS image; checkout, Firebase, order status, and WhatsApp still require internet.

## Deployment
1. Back up current deployment.
2. Upload `index.html`, `manifest.webmanifest`, `razh-pwa-icon.svg`, and `sw.js` to the same GitHub Pages root as `index.html`.
3. Keep `backend.js`, `admin.html`, `ui.js`, Firestore Rules and database unchanged.
4. Deploy on HTTPS (GitHub Pages supports HTTPS).
5. Test favorite add/remove, favorite filter, app reload, and PWA install prompt / browser menu.

## Limitations
- Favorites are stored only in localStorage on the current browser.
- This phase does not implement remote push notifications, buyer account login, product reviews, or inventory.
- Offline mode is only a cached shell. Orders, tracking, payments and Firebase actions need a connection.
- Browser install UX varies by Android browser. Some browsers show install from the menu instead of a prompt.
