// The ✕ on every screen. One tap: forget the key, leave no screen behind, show the decoy.
import { useLock } from '@shared/security/lock'

export function QuickExitButton() {
  const { lock } = useLock()
  return (
    <button
      aria-label="Quick exit"
      title="Quick exit"
      onClick={() => {
        lock()
        window.location.replace('/') // full reload: nothing private stays in memory
      }}
      style={{
        position: 'fixed', top: 'max(8px, env(safe-area-inset-top))', right: 8, zIndex: 50,
        width: 44, height: 44, borderRadius: 22, border: 0, background: 'var(--lavender)',
        fontSize: 20, cursor: 'pointer',
      }}
    >
      ✕
    </button>
  )
}
