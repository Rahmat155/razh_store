# RAZH STORE — Security Review Notes (Phase 7)

## Addressed in this phase
- Removed buyer-side password collection from checkout.
- Removed password transmission in the WhatsApp payment-proof message.
- Retained only package-required email input.

## Risks to address before taking real payments
1. **Payment trust boundary:** Do not mark an order paid from browser redirects or client-side JavaScript. Verify gateway webhooks on a trusted backend, validate signatures, use idempotency and reconcile amount/currency/order ID.
2. **Firestore public exact-document reads:** `/orders/{id}` and `/claims/{id}` allow `get: if true`. Anyone who obtains a full document ID can read that document. Keep IDs and tracking URLs private. Consider authenticated customer ownership or short-lived server-issued access tokens in a future architecture.
3. **Cloudinary uploads:** Unsigned upload presets are public by design. Restrict allowed formats, file size, upload folder and transformations in Cloudinary settings; do not rely on the preset name as a secret.
4. **Admin access:** Keep Firebase Authentication enabled, enforce strong unique passwords and MFA where available, and periodically review the fixed admin UID and account access.
5. **Firestore Rules:** Test Rules in Firebase Emulator / Rules Playground and back up the live Rules before every change. Do not replace production Rules blindly.
6. **Personal data:** Collect only information needed for fulfillment. Never ask buyers for passwords, OTPs, recovery codes, or primary account credentials.
7. **Monitoring:** Review admin logs and Firebase usage/billing alerts; configure budget alerts and abuse monitoring.

## Not performed
- No penetration test, Firebase Emulator test, live rules deployment, Cloudinary test, payment gateway integration, or production webhook validation.
- This report is a code-level review note, not a security certification.
