import type { RouteObject } from 'react-router-dom'
import JournalEditor from './screens/JournalEditor'
import JournalList from './screens/JournalList'

export const routes: RouteObject[] = [
  { path: '/journal', element: <JournalList /> },
  { path: '/journal/new', element: <JournalEditor /> },
  { path: '/journal/:entryId', element: <JournalEditor /> },
]
