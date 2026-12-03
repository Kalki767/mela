// /journal/new — Write freely or pick a prompt; save encrypted on the phone
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function JournalEditor() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="journal">
        <span>Write freely or pick a prompt; save encrypted on the phone</span>
      </Placeholder>
    </Screen>
  )
}
