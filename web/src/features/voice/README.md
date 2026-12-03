# Voice assistant

**Owner:** _(name)_  ·  **Branch:** `feat/voice`  ·  **Folder:** `web/src/features/voice/` (only edit inside it)

**Goal:** Blind and low-vision women can use the whole app by voice and with a screen reader.

## What it looks like
- Voice mode toggle (Settings; first-run offer)
- Recorded human audio on lessons (course owner plays it)
- New screen announced (its heading read aloud)
- Mic button: “next lesson”, “journal”, “help”, “go home”

## Flow
1. Turn voice mode on → each screen is announced
2. Say a command → the app navigates
3. With TalkBack on, every button has a clear label

## Done for the demo (5 Dec)
- [ ] `init()` announces screens when `profile.voice` is on
- [ ] 3–4 voice commands where SpeechRecognition exists; a clear fallback where it doesn't
- [ ] TalkBack walk-through of the demo path with no unlabeled button
- [ ] Agree the PIN-gesture alternative with the safe-entry owner

## Stretch (only if done early)
- Read-aloud for any card on long-press

## Uses
- `speak.ts` (Web Speech API)
- `@shared/profile` (voice)

## Watch out
- Amharic speech voices are missing on many phones: rely on recorded audio for lessons and test the demo phone early
- SpeechRecognition usually needs a connection: say so in the UI
