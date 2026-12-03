// Shown on Home: "Ready for step 3?" Taps go straight to the next lesson.
// TODO(owner): read the next step from secure storage; hide when reminders are off.
import { Card } from '@shared/ui/ui'

export function NudgeCard() {
  return (
    <Card soft to="/course" label="Continue your healing course">
      <strong>Ready for your next step?</strong>
      <p className="muted" style={{ margin: 0 }}>A few quiet minutes, whenever you are ready.</p>
    </Card>
  )
}
