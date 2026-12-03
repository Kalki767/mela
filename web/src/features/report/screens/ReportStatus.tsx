// /report/status — Sent reports and their status; withdraw
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function ReportStatus() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="report">
        <span>Sent reports and their status; withdraw</span>
      </Placeholder>
    </Screen>
  )
}
