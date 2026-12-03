# “I'm not safe right now”

**Owner:** _(name)_  ·  **Branch:** `feat/crisis`  ·  **Folder:** `web/src/features/crisis/` (only edit inside it)

**Goal:** One tap from any screen gets her to a person or to emergency numbers, even offline. AI never handles a crisis.

## What it looks like
- Red button fixed at the bottom of every screen (already in the Shell)
- Full screen: “Talk to a counsellor now” (only when one is online) + emergency contacts as tap-to-call cards + “I'm safe now”

## Flow
1. Tap the button → /crisis
2. Online and a counsellor available → “Talk now” → POST /api/crisis → opens /talk/<sessionId> (crisis chats jump to the top of the counsellor queue)
3. Offline or nobody online → contacts only; the alert still records a 24-hour follow-up when online
4. “I'm safe now” → POST /api/crisis/{id}/safe if an alert exists → back

## Done for the demo (5 Dec)
- [ ] Basic working version is here: polish
- [ ] All numbers in `contacts.ts` confirmed (`confirmed: true`)
- [ ] Works in airplane mode (contacts show)
- [ ] English + Amharic

## Stretch (only if done early)
- Queue the alert while offline and send it when back online

## Uses
- `/api/crisis/status`, `POST /api/crisis`, `POST /api/crisis/{id}/safe`
- `@shared/events` → `crisis.raised`

## Watch out
- Never block the contacts behind a network call
