# RAZH STORE Phase 6 — Order Status Notifications

- Added opt-in browser notifications for order status changes.
- Added local status-change history records (up to 12 events per order) for future UI expansion.
- Notifications are sent only when the app is open/active enough to poll order status; this is NOT remote push and does not wake a closed browser.
- No Firestore schema or Rules changes.
- Permission is requested only after buyer taps "Aktifkan notifikasi".
- Browser support and notification display depend on device/browser settings.
- Test: create a test order, enable notifications, change status in admin, keep buyer page open, wait for polling or refresh status.
