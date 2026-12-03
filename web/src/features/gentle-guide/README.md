# Gentle guide (reminders)

**Owner:** _(name)_  ·  **Branch:** `feat/gentle-guide`  ·  **Folder:** `web/src/features/gentle-guide/` (only edit inside it)

**Goal:** Discreet nudges help her keep going with the course.

## What it looks like
- Nudge card on Home (“Ready for your next step?”)
- Reminder settings: on/off, preferred time, “Send a test reminder”
- Notification text is neutral (“You have a new note”) and never names the app's purpose

## Flow
1. Lesson completed → `lesson.completed` event → next nudge saved
2. Home shows the nudge when a step is due
3. Tap → PIN → next lesson

## Done for the demo (5 Dec)
- [ ] Nudge card driven by real progress
- [ ] Settings screen saves `profile.reminders`
- [ ] Test reminder shows a neutral notification (Notification API, permission asked only from settings)

## Stretch (only if done early)
- Server Web Push (needs one Go library, talk to the backend owner)

## Uses
- `@shared/events` (listen only)
- `@shared/profile`
- `@shared/storage/secure`

## Watch out
- A notification must never reveal the app (decision: gentle guide)
