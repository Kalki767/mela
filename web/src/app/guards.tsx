import { Navigate, Outlet } from 'react-router-dom'
import { useLock } from '@shared/security/lock'
import { useProfile } from '@shared/profile/profile'

/** Anything private needs the PIN first. Locked → back to the decoy. */
export function RequireUnlocked() {
  const { status } = useLock()
  if (status === 'loading') return null
  return status === 'unlocked' ? <Outlet /> : <Navigate to="/" replace />
}

/** Main app screens need onboarding finished. */
export function RequireOnboarded() {
  const { profile, ready } = useProfile()
  if (!ready) return null
  return profile.onboarded ? <Outlet /> : <Navigate to="/setup/language" replace />
}
