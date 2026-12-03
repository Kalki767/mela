// "/" — the disguised first screen. Looks like a plain notes app.
// First run: explain the secret gesture, then create a PIN.
// Later runs: tap the "Notes" title 3 times to show the PIN pad.
// TODO(owner): polish the decoy, decide the gesture, add a decoy PIN (open question, Task 7).
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLock } from '@shared/security/lock'
import { useProfile } from '@shared/profile/profile'
import { Button } from '@shared/ui/ui'

const FAKE_NOTES = ['Groceries', 'Lecture 4 summary', 'Birthday ideas', 'Library books']

export default function Gate() {
  const { status, createPin, unlock } = useLock()
  const { profile, ready } = useProfile()
  const navigate = useNavigate()
  const [showPin, setShowPin] = useState(false)
  const taps = useRef(0)

  useEffect(() => {
    if (status === 'unlocked' && ready) {
      if (!profile.onboarded) navigate('/setup/language', { replace: true })
      else navigate(profile.door === 'supporter' ? '/supporter' : '/home', { replace: true })
    }
  }, [status, ready, profile, navigate])

  if (status === 'loading') return null

  if (status === 'new') return <PinPad mode="create" onDone={async (pin) => (await createPin(pin), true)} />
  if (showPin) return <PinPad mode="unlock" onDone={unlock} onCancel={() => setShowPin(false)} />

  return (
    <main className="screen stack">
      <h1
        onClick={() => {
          taps.current += 1
          if (taps.current >= 3) {
            taps.current = 0
            setShowPin(true)
          }
        }}
      >
        Notes
      </h1>
      {FAKE_NOTES.map((n) => (
        <div className="card" key={n}>
          {n}
        </div>
      ))}
    </main>
  )
}

function PinPad({
  mode,
  onDone,
  onCancel,
}: {
  mode: 'create' | 'unlock'
  onDone: (pin: string) => Promise<boolean>
  onCancel?: () => void
}) {
  const [pin, setPin] = useState('')
  const [first, setFirst] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const title =
    mode === 'unlock' ? 'Enter PIN' : first === null ? 'Create a PIN (4–6 digits)' : 'Enter the same PIN again'

  async function submit() {
    if (pin.length < 4) return
    setError('')
    if (mode === 'create' && first === null) {
      setFirst(pin)
      setPin('')
      return
    }
    if (mode === 'create' && first !== pin) {
      setError('The PINs did not match. Try again.')
      setFirst(null)
      setPin('')
      return
    }
    setBusy(true)
    const ok = await onDone(pin)
    setBusy(false)
    if (!ok) {
      setError('Wrong PIN')
      setPin('')
    }
  }

  return (
    <main className="screen stack" aria-label={title}>
      {mode === 'create' && first === null && (
        <p className="muted">
          This app looks like a notes app. To open it next time, tap the word “Notes” three times, then enter your PIN.
        </p>
      )}
      <h1>{title}</h1>
      <input
        aria-label="PIN"
        inputMode="numeric"
        type="password"
        autoComplete="off"
        maxLength={6}
        value={pin}
        onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
        onKeyDown={(e) => e.key === 'Enter' && submit()}
        style={{ fontSize: 32, letterSpacing: 12, textAlign: 'center', padding: 12, borderRadius: 12, border: '1.5px solid var(--lavender)' }}
        autoFocus
      />
      {error && <p role="alert">{error}</p>}
      <Button block disabled={pin.length < 4 || busy} onClick={submit}>
        {mode === 'unlock' ? 'Open' : 'Continue'}
      </Button>
      {onCancel && (
        <Button variant="ghost" block onClick={onCancel}>
          Back
        </Button>
      )}
    </main>
  )
}
