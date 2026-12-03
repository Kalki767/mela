// /course — Course map: steps for her faith path, progress, "Continue step N"
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function CourseMap() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="healing-course">
        <span>Course map: steps for her faith path, progress, "Continue step N"</span>
      </Placeholder>
    </Screen>
  )
}
