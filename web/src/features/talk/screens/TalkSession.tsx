// /talk/:sessionId — Waiting → chat with the counsellor (live), audio button as stretch
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function TalkSession() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="talk">
        <span>Waiting → chat with the counsellor (live), audio button as stretch</span>
      </Placeholder>
    </Screen>
  )
}
