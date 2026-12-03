import type { RouteObject } from 'react-router-dom'
import ReminderSettings from './screens/ReminderSettings'

export { NudgeCard } from './NudgeCard'
export { init } from './init'

export const routes: RouteObject[] = [
  { path: '/reminders', element: <ReminderSettings /> },
]
