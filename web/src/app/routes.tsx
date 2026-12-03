// The ONLY place features are wired in. Every feature is already registered,
// so feature owners never need to edit this file.
import type { RouteObject } from 'react-router-dom'
import { RequireOnboarded, RequireUnlocked } from './guards'
import Shell from './Shell'
import Home from './Home'
import Settings from './Settings'
import NotFound from './NotFound'

import * as safeEntry from '../features/safe-entry'
import * as urgentCare from '../features/urgent-care'
import * as course from '../features/healing-course'
import * as journal from '../features/journal'
import * as crisis from '../features/crisis'
import * as talk from '../features/talk'
import * as report from '../features/report'
import * as supporter from '../features/supporter-guide'
import * as skills from '../features/skills'
import * as gentleGuide from '../features/gentle-guide'

export const routes: RouteObject[] = [
  ...safeEntry.publicRoutes,
  {
    element: <RequireUnlocked />,
    children: [
      ...safeEntry.setupRoutes,
      {
        element: <RequireOnboarded />,
        children: [
          {
            element: <Shell />,
            children: [
              { path: '/home', element: <Home /> },
              { path: '/settings', element: <Settings /> },
              ...urgentCare.routes,
              ...course.routes,
              ...journal.routes,
              ...crisis.routes,
              ...talk.routes,
              ...report.routes,
              ...supporter.routes,
              ...skills.routes,
              ...gentleGuide.routes,
            ],
          },
        ],
      },
    ],
  },
  { path: '*', element: <NotFound /> },
]
