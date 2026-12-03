// /talk — Choose therapist or religious leader, then chat or audio
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function TalkStart() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="talk">
        <span>Choose therapist or religious leader, then chat or audio</span>
      </Placeholder>
    </Screen>
  )
}
