// /course/:lessonId — Lesson: text, ▶ recorded audio, reflection question, Done
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function Lesson() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="healing-course">
        <span>Lesson: text, ▶ recorded audio, reflection question, Done</span>
      </Placeholder>
    </Screen>
  )
}
