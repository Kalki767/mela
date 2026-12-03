# Private journal

**Owner:** _(name)_  ·  **Branch:** `feat/journal`  ·  **Folder:** `web/src/features/journal/` (only edit inside it)

**Goal:** She can write privately; entries never leave her phone.

## What it looks like
- List of entries (date + first line)
- “New entry” with optional prompt chips (“Today I noticed…”, “Something that helped…”)
- Editor: big text area, Save, Delete

## Flow
1. Home → “My journal” → list
2. New entry → pick a prompt or write freely → Save
3. Tap an entry → edit or delete

## Done for the demo (5 Dec)
- [ ] Entries saved with `secureSet('journal:<id>', {id, text, prompt, createdAt, updatedAt})`
- [ ] List uses `secureList('journal:')`
- [ ] Works offline; nothing sent to the server
- [ ] Emits `journal.saved`

## Stretch (only if done early)
- Dictation with the voice owner's helper
- Share one entry with her counsellor (only if she taps it; later)

## Uses
- `@shared/storage/secure`
- `@shared/events`

## Watch out
- Delete must really delete (`secureDel`)
