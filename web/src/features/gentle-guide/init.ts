// Runs once at app start. Listens to other features through events (no imports between features).
// TODO(owner): store "next step is due" in secure storage and decide how to remind:
//  - in-app: <NudgeCard /> on Home (works everywhere, build this first)
//  - notification: registration.showNotification() with NEUTRAL text only, e.g. "You have a new note".
//    Never the app's real purpose. Web Push from the server is a stretch (needs one Go library).
import { on } from '@shared/events'

let started = false
export function init() {
  if (started) return
  started = true
  on('lesson.completed', ({ step }) => {
    console.debug('[gentle-guide] lesson completed, next step', step + 1)
  })
}
