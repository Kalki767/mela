# Report when ready

**Owner:** _(name)_  ·  **Branch:** `feat/report`  ·  **Folder:** `web/src/features/report/` (only edit inside it)

**Goal:** When she chooses, she sends a report to ONE service she picks, after a consent screen that shows exactly what is sent.

## What it looks like
- Start: gentle intro (“Only when you are ready”) + cards per service type with “what happens next”
- Form: only what she chooses to share (when, where, what help she wants), contact preference: none / in the app / phone call
- Consent screen: lists every field and the receiving service, “Send” and “Go back”
- Status list: sent → received → in progress; Withdraw

## Flow
1. Home → Report when ready → pick a service (GET /api/services)
2. Fill the short form
3. Consent screen → Send → POST /api/reports with `consent.given: true` and the exact consent text shown
4. Confirmation → /report/status (GET /api/reports/mine)
5. She can withdraw (POST /api/reports/{id}/withdraw)

## Done for the demo (5 Dec)
- [ ] Full flow works with the console partner inbox (onestop1 / mela-demo)
- [ ] Consent text is generated from the fields she filled
- [ ] Never pushed: no reminders to report anywhere in the app

## Stretch (only if done early)
- Save a draft encrypted on the phone

## Uses
- `/api/services`, `/api/reports`, `/api/reports/mine`, `/api/reports/{id}/withdraw`
- `@shared/events` → `report.sent`

## Watch out
- This is the hackathon's must-show: confidential reporting + referral
