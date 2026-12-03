// Survivor home. Owner: app-shell owner. Tiles link to each feature's route.
import { Navigate } from 'react-router-dom'
import { useProfile } from '@shared/profile/profile'
import { Card, Screen } from '@shared/ui/ui'
import { NudgeCard } from '../features/gentle-guide'

const TILES = [
  { to: '/course', title: 'My healing course', hint: 'One gentle step at a time' },
  { to: '/journal', title: 'My journal', hint: 'Private, only on this phone' },
  { to: '/talk', title: 'Talk to someone', hint: 'Counsellor or religious leader' },
  { to: '/report', title: 'Report when ready', hint: 'Only if and when you choose' },
  { to: '/skills', title: 'Grow stronger', hint: 'Skills for your future' },
  { to: '/urgent-care', title: 'Urgent care', hint: 'Medical care in the first days' },
]

export default function Home() {
  const { profile } = useProfile()
  if (profile.door === 'supporter') return <Navigate to="/supporter" replace />
  return (
    <Screen title="Welcome back">
      <NudgeCard />
      <div className="tile-grid">
        {TILES.map((t) => (
          <Card key={t.to} to={t.to} label={t.title}>
            <strong>{t.title}</strong>
            <p className="muted" style={{ margin: 0, fontSize: 14 }}>
              {t.hint}
            </p>
          </Card>
        ))}
      </div>
      <Card to="/settings" soft label="Settings">
        Settings
      </Card>
    </Screen>
  )
}
