# Talk to someone (counsellor sessions)

**Owner:** _(name)_  ·  **Branch:** `feat/talk`  ·  **Folder:** `web/src/features/talk/` (only edit inside it)

**Goal:** She talks privately with a therapist or a trained religious leader of her path, by chat or audio. No video.

## What it looks like
- Start: two cards (therapist / religious leader of her path), then Chat or Audio
- Waiting screen: “A counsellor will be with you soon” + leave button
- Chat: bubbles, her nickname only, counsellor's display name, send box, end session

## Flow
1. Home → Talk to someone → choose who → choose chat/audio
2. POST /api/sessions → /talk/<id> (waiting)
3. Listen on /api/sessions/{id}/events: `session.updated` (accepted) and `message`
4. Send with POST /api/sessions/{id}/messages
5. End → POST /api/sessions/{id}/close

## Done for the demo (5 Dec)
- [ ] Chat works end to end with the console (therapist1 / mela-demo)
- [ ] Waiting, active and closed states
- [ ] Offline message: “You need a connection to talk to someone” + link to /crisis

## Stretch (only if done early)
- Audio call: WebRTC in the browser, signalling sent as messages with `kind: 'signal'` (the server relays them, never stores them)

## Uses
- `@shared/api/client` (`api`, `events`)
- `@shared/api/types` (Session, Message)
- `@shared/profile` (faithPath)

## Watch out
- Mode is `chat` or `audio` only. Video was removed (team decision, 2 Dec)
