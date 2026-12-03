# Step-by-step healing course

**Owner:** _(name)_  ·  **Branch:** `feat/healing-course`  ·  **Folder:** `web/src/features/healing-course/` (only edit inside it)

**Goal:** She follows short lessons in her faith path or the neutral path, offline, at her own pace.

## What it looks like
- Course map: steps 1…N with progress; a big “Continue step N” button
- Lesson screen: title, short text, ▶ recorded audio, reflection question, “Done”
- Same lesson in 5 versions: Orthodox, Muslim, Protestant, Catholic, neutral

## Flow
1. Home → “My healing course” → course map
2. Tap the next step → lesson → listen or read
3. Answer the reflection (optional) → “Save to my journal” or skip
4. “Done” → progress saved → emit `lesson.completed` → next step unlocks

## Done for the demo (5 Dec)
- [ ] 3 lessons in `content/lessons.json` render for her path (fallback to neutral)
- [ ] Progress saved encrypted (`secureSet('course:progress', …)`)
- [ ] Works in airplane mode (content is bundled)
- [ ] Audio plays when the file exists

## Stretch (only if done early)
- Reflection answer saved straight into the journal (journal owner exposes nothing: write `journal:<id>` items in the same shape, agreed with them)

## Uses
- `content/lessons.json` (placeholder text, to be written by a psychologist and religious advisers)
- `@shared/profile` (faithPath, language)
- `@shared/storage/secure`
- `@shared/events` → emit `lesson.completed`

## Watch out
- Never mention forgiveness (decision #7)
- Placeholder text stays marked as placeholder until signed off
