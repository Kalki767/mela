// Read text aloud with the browser's speech engine (Web Speech API).
// Amharic voices are missing on many phones: lessons therefore use RECORDED human audio,
// and speak() is for short UI text. Test on the demo phone early.
export function speak(text: string, lang = 'en-US') {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = lang
  u.rate = 0.95
  window.speechSynthesis.speak(u)
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}
