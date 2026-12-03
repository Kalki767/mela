# Safe entry and safety layer (hidden app, PIN, quick exit, onboarding)

**Owner:** _(name)_  ·  **Branch:** `feat/safe-entry`  ·  **Folder:** `web/src/features/safe-entry/` (only edit inside it)

**Goal:** She can open the app safely, and nobody glancing at her phone can tell what it is.

## What it looks like
- Neutral icon and name (“Notes”) with a decoy screen of fake notes
- PIN pad (4–6 digits); first run: create + confirm
- Onboarding: language → door (“I'm a survivor” / “I know a survivor”) → faith path → one skippable question
- ✕ quick exit fixed in the corner of every screen (already in the Shell)

## Flow
1. Tap the icon → decoy “Notes” screen
2. Tap “Notes” 3 times → PIN pad (first run: create PIN, with a one-line explanation of the gesture)
3. Language → door → (survivor) path → “Did this happen in the last 5 days?” Yes → /urgent-care, No/Skip → /home
4. Supporter door → /supporter
5. ✕ anywhere → key forgotten, page reloads on the decoy; reopening needs the PIN
6. After 1 minute in the background the app locks itself

## Done for the demo (5 Dec)
- [ ] A basic working version is already here: polish the look and wording
- [ ] Decoy looks believable (a real-looking notes list)
- [ ] Wrong PIN message, no lockout loop
- [ ] Every onboarding screen in English + Amharic
- [ ] Works with TalkBack (agree the gesture with the voice owner)

## Stretch (only if done early)
- Decoy PIN that opens an empty notes app (open question, Task 7)
- Change PIN in settings

## Uses
- `@shared/security/lock` (createPin, unlock, lock)
- `@shared/profile/profile` (update language, door, faithPath, firstStep, onboarded)

## Watch out
- Never show “Mela”, “survivor” or “healing” before the PIN
- The PIN protects against someone picking up her phone, not a forensic attack (see crypto.ts)
