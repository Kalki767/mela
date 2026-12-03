import type { RouteObject } from 'react-router-dom'
import SupporterHome from './screens/SupporterHome'
import SupporterModule from './screens/SupporterModule'

export const routes: RouteObject[] = [
  { path: '/supporter', element: <SupporterHome /> },
  { path: '/supporter/:moduleId', element: <SupporterModule /> },
]
