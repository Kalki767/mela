// App lock: PIN setup, unlock, lock, auto-lock.
// Owned by the safe-entry feature. Other features only call useLock() to read status.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { idbGet, idbSet } from '../storage/idb'
import { deriveKey, open, randomBytes, seal, type Sealed } from './crypto'
import { setKey } from './keyring'
import { emit } from '../events'

type Status = 'loading' | 'new' | 'locked' | 'unlocked'

type LockApi = {
  status: Status
  createPin: (pin: string) => Promise<void>
  unlock: (pin: string) => Promise<boolean>
  lock: () => void
}

const LockContext = createContext<LockApi | null>(null)
const VERIFY = 'notes-ok'
/** Lock when the app has been in the background longer than this. */
export const AUTO_LOCK_MS = 60_000

export function LockProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    idbGet('lock:salt').then((salt) => setStatus(salt ? 'locked' : 'new'))
  }, [])

  const createPin = useCallback(async (pin: string) => {
    const salt = randomBytes(16)
    const key = await deriveKey(pin, salt)
    await idbSet('lock:salt', Array.from(salt))
    await idbSet('lock:verifier', await seal(key, VERIFY))
    setKey(key)
    setStatus('unlocked')
    emit('app.unlocked', {})
  }, [])

  const unlock = useCallback(async (pin: string) => {
    const salt = await idbGet<number[]>('lock:salt')
    const verifier = await idbGet<Sealed>('lock:verifier')
    if (!salt || !verifier) return false
    try {
      const key = await deriveKey(pin, new Uint8Array(salt))
      if ((await open<string>(key, verifier)) !== VERIFY) return false
      setKey(key)
      setStatus('unlocked')
      emit('app.unlocked', {})
      return true
    } catch {
      return false // wrong PIN: decryption fails
    }
  }, [])

  const lock = useCallback(() => {
    setKey(null)
    setStatus((s) => (s === 'unlocked' ? 'locked' : s))
    emit('app.locked', {})
  }, [])

  // Auto-lock after time in the background.
  useEffect(() => {
    let hiddenAt = 0
    const onVis = () => {
      if (document.visibilityState === 'hidden') hiddenAt = Date.now()
      else if (hiddenAt && Date.now() - hiddenAt > AUTO_LOCK_MS) lock()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [lock])

  const value = useMemo(() => ({ status, createPin, unlock, lock }), [status, createPin, unlock, lock])
  return <LockContext.Provider value={value}>{children}</LockContext.Provider>
}

export function useLock(): LockApi {
  const ctx = useContext(LockContext)
  if (!ctx) throw new Error('useLock must be used inside LockProvider')
  return ctx
}
