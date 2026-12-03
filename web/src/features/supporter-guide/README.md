# Supporter guide (“I know a survivor”)

**Owner:** _(name)_  ·  **Branch:** `feat/supporter-guide`  ·  **Folder:** `web/src/features/supporter-guide/` (only edit inside it)

**Goal:** People around her learn how to listen without blame and how to help her get care.

## What it looks like
- Home for the supporter door: 4 module cards
- Module: short text, optional audio, “What to say / what not to say” examples
- “Where to get help” list (services + hotlines)

## Flow
1. Door “I know a survivor” → /supporter
2. Tap a module → read or listen → back

## Done for the demo (5 Dec)
- [ ] 4 modules from `content/modules.json` render
- [ ] English + Amharic
- [ ] Works offline
- [ ] Never asks for the survivor's name or details; the app never contacts family

## Stretch (only if done early)
- Progress ticks per module

## Uses
- `content/modules.json` (placeholder, to be written with the psychologist)
- `/api/services` for the help list
