import type { RouteObject } from 'react-router-dom'
import UrgentCare from './screens/UrgentCare'

export const routes: RouteObject[] = [
  { path: '/urgent-care', element: <UrgentCare /> },
]
