import type { RouteObject } from 'react-router-dom'
import SkillsCourse from './screens/SkillsCourse'
import SkillsHome from './screens/SkillsHome'

export const routes: RouteObject[] = [
  { path: '/skills', element: <SkillsHome /> },
  { path: '/skills/:courseId', element: <SkillsCourse /> },
]
