# Urgent-care card

**Owner:** _(name)_  ·  **Branch:** `feat/urgent-care`  ·  **Folder:** `web/src/features/urgent-care/` (only edit inside it)

**Goal:** If the assault was recent, she sees what care is time-sensitive and where to get it.

## What it looks like
- One calm screen with two time cards: PEP within 72 hours, emergency contraception within 5 days
- Nearest one-stop centre (name, hours, tap to call)
- A line saying medical care does not require a police report (to confirm in Task 2)

## Flow
1. Shown after “Yes” on the first-step question
2. Always reachable later from the Home tile

## Done for the demo (5 Dec)
- [ ] Static content in English + Amharic
- [ ] Text checked by the team against decision #15
- [ ] Works offline

## Stretch (only if done early)
- Show hours remaining since the time she enters (stored only on the phone)

## Uses
- `/api/services` for the one-stop centre (cache a copy for offline)

## Watch out
- Keep it short and gentle: no graphic wording
- Facts must be confirmed before the demo (Task 2)
