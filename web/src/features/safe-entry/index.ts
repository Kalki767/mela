import type { RouteObject } from 'react-router-dom'
import { createElement } from 'react'
import Gate from './screens/Gate'
import { Door, FirstStep, Language, Path } from './screens/Setup'

export { QuickExitButton } from './QuickExit'

/** Shown while locked. */
export const publicRoutes: RouteObject[] = [{ path: '/', element: createElement(Gate) }]

/** Shown after unlock, before onboarding is finished (no shell, no crisis bar yet). */
export const setupRoutes: RouteObject[] = [
  { path: '/setup/language', element: createElement(Language) },
  { path: '/setup/door', element: createElement(Door) },
  { path: '/setup/path', element: createElement(Path) },
  { path: '/setup/first-step', element: createElement(FirstStep) },
]
