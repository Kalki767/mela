// /reminders — Reminder time, on/off, test reminder
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function ReminderSettings() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="gentle-guide">
        <span>Reminder time, on/off, test reminder</span>
      </Placeholder>
    </Screen>
  )
}
