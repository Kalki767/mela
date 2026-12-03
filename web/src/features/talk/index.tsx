import type { RouteObject } from 'react-router-dom'
import TalkSession from './screens/TalkSession'
import TalkStart from './screens/TalkStart'

export const routes: RouteObject[] = [
  { path: '/talk', element: <TalkStart /> },
  { path: '/talk/:sessionId', element: <TalkSession /> },
]
