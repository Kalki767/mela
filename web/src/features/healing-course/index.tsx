import type { RouteObject } from 'react-router-dom'
import CourseMap from './screens/CourseMap'
import Lesson from './screens/Lesson'

export const routes: RouteObject[] = [
  { path: '/course', element: <CourseMap /> },
  { path: '/course/:lessonId', element: <Lesson /> },
]
