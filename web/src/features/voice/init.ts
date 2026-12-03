// Runs once at app start.
// TODO(owner): when profile.voice is on,
//  1. announce each new screen (read its <h1>) after navigation,
//  2. a mic button with 3–4 commands: "next lesson", "journal", "help" (→ /crisis), "go home",
//     using SpeechRecognition where the browser supports it (needs a connection on most phones),
//  3. check every screen works with TalkBack (Android screen reader): labels on every button.
let started = false
export function init() {
  if (started) return
  started = true
}
