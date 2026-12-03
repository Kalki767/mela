import type { RouteObject } from 'react-router-dom'
import { CrisisScreen } from './Crisis'

export { CrisisButton } from './Crisis'

export const routes: RouteObject[] = [{ path: '/crisis', element: <CrisisScreen /> }]
