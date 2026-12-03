import { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { LockProvider } from '@shared/security/lock'
import { ProfileProvider } from '@shared/profile/profile'
import { routes } from './routes'
import * as gentleGuide from '../features/gentle-guide'
import * as voice from '../features/voice'

const router = createBrowserRouter(routes)

export default function App() {
  useEffect(() => {
    gentleGuide.init()
    voice.init()
  }, [])
  return (
    <LockProvider>
      <ProfileProvider>
        <RouterProvider router={router} />
      </ProfileProvider>
    </LockProvider>
  )
}
