// /report/:serviceId — Short form → consent screen → send
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function ReportForm() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="report">
        <span>Short form → consent screen → send</span>
      </Placeholder>
    </Screen>
  )
}
