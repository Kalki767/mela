// Frame around every main screen: quick exit (top), crisis button (bottom), back/home links.
import { Link, Outlet, useLocation } from 'react-router-dom'
import { QuickExitButton } from '../features/safe-entry'
import { CrisisButton } from '../features/crisis'
import { useProfile } from '@shared/profile/profile'

export default function Shell() {
  const { pathname } = useLocation()
  const { profile } = useProfile()
  const home = profile.door === 'supporter' ? '/supporter' : '/home'
  return (
    <>
      <QuickExitButton />
      {pathname !== home && (
        <nav style={{ padding: '12px 16px 0', maxWidth: 560, margin: '0 auto' }}>
          <Link to={home} aria-label="Home">
            ← Home
          </Link>
        </nav>
      )}
      <Outlet />
      {pathname !== '/crisis' && <CrisisButton />}
    </>
  )
}
