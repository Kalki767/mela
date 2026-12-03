import { useProfile } from '@shared/profile/profile'
import { Button } from '@shared/ui/ui'
import { speak } from './speak'

export function VoiceToggle() {
  const { profile, update } = useProfile()
  return (
    <Button
      variant="secondary"
      block
      aria-pressed={profile.voice}
      onClick={async () => {
        await update({ voice: !profile.voice })
        if (!profile.voice) speak('Voice mode is on')
      }}
    >
      Voice mode: {profile.voice ? 'on' : 'off'}
    </Button>
  )
}
