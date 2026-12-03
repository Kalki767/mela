// /report — “Only when you are ready”: what each service does
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function ReportStart() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="report">
        <span>“Only when you are ready”: what each service does</span>
      </Placeholder>
    </Screen>
  )
}
