// Her choices, stored encrypted on the phone: language, door, faith path, voice, reminders.
// Set during onboarding (safe-entry feature); read anywhere with useProfile().
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { secureGet, secureSet } from '../storage/secure'
import { useLock } from '../security/lock'

export type Lang = 'en' | 'am' | 'om' | 'ti'
export type Door = 'survivor' | 'supporter'
export type FaithPath = 'orthodox' | 'muslim' | 'protestant' | 'catholic' | 'neutral'

export type Profile = {
  language: Lang
  door?: Door
  faithPath?: FaithPath
  /** 'recent' = within 5 days → urgent-care card; 'skipped' or 'not_recent' otherwise */
  firstStep?: 'recent' | 'not_recent' | 'skipped'
  voice: boolean
  reminders: boolean
  onboarded: boolean
}

const DEFAULT: Profile = { language: 'en', voice: false, reminders: true, onboarded: false }

type ProfileApi = { profile: Profile; ready: boolean; update: (patch: Partial<Profile>) => Promise<void> }
const ProfileContext = createContext<ProfileApi | null>(null)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const { status } = useLock()
  const [profile, setProfile] = useState<Profile>(DEFAULT)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (status !== 'unlocked') {
      setProfile(DEFAULT) // forget everything in memory when locked
      setReady(false)
      return
    }
    secureGet<Profile>('profile').then((p) => {
      setProfile({ ...DEFAULT, ...p })
      setReady(true)
    })
  }, [status])

  const current = useRef(profile)
  current.current = profile

  const update = useCallback(async (patch: Partial<Profile>) => {
    const next = { ...current.current, ...patch }
    current.current = next
    setProfile(next)
    await secureSet('profile', next)
  }, [])

  const value = useMemo(() => ({ profile, ready, update }), [profile, ready, update])
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

export function useProfile(): ProfileApi {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useProfile must be used inside ProfileProvider')
  return ctx
}
