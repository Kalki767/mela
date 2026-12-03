// /journal — Entries list + New entry
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function JournalList() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="journal">
        <span>Entries list + New entry</span>
      </Placeholder>
    </Screen>
  )
}
