// /skills/:courseId — Course details + mock Enrol
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function SkillsCourse() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="skills">
        <span>Course details + mock Enrol</span>
      </Placeholder>
    </Screen>
  )
}
