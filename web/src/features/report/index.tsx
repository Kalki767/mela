import type { RouteObject } from 'react-router-dom'
import ReportForm from './screens/ReportForm'
import ReportStart from './screens/ReportStart'
import ReportStatus from './screens/ReportStatus'

export const routes: RouteObject[] = [
  { path: '/report', element: <ReportStart /> },
  { path: '/report/:serviceId', element: <ReportForm /> },
  { path: '/report/status', element: <ReportStatus /> },
]
