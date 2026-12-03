// /urgent-care — Urgent-care card: PEP within 72 hours, emergency contraception within 5 days, nearest one-stop centre
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function UrgentCare() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="urgent-care">
        <span>Urgent-care card: PEP within 72 hours, emergency contraception within 5 days, nearest one-stop centre</span>
      </Placeholder>
    </Screen>
  )
}
