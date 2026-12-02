# RAZH STORE Phase 7 — Checkout Security Hardening

## Implemented
- Removed buyer password field from package checkout UI.
- Removed `buyerPassword` client variable and validation.
- Removed password from the WhatsApp proof message.
- Email remains optional-by-package and is sent to the admin WhatsApp when the selected package requires an email.
- Added explicit buyer guidance not to share passwords or OTPs in the store form/chat.

## Deployment
1. Back up the current site.
2. Replace only `index.html` with the Phase 7 version.
3. No Firestore Rules, database schema, `backend.js`, or admin panel changes are required.
4. Test packages that require email and packages that do not.

## Important limitations / remaining security work
- This is a client-side safety improvement, not a complete security audit or certification.
- Payment gateway integration is NOT included. GitHub Pages cannot safely hold payment secrets or verify payment webhooks. A trusted backend/serverless function is required for gateway API calls, webhook signature verification, idempotency and order status updates.
- Firebase web `apiKey` and Cloudinary unsigned upload preset are client-visible configuration; access control must rely on Firebase Security Rules and Cloudinary upload restrictions, not secrecy.
- Existing order and claim lookup rules allow a public `get` when the exact random document ID is known. Treat the full ID and tracking link as private; never post them publicly.
- Browser notifications in Phase 6 are local polling notifications, not remote push.
- No live Firebase, gateway, WhatsApp or Cloudinary production tests were performed.
