import { useProfile } from '@shared/profile/profile'
import { LANGUAGES } from '@shared/i18n/i18n'
import { Card, Screen } from '@shared/ui/ui'
import { VoiceToggle } from '../features/voice'

export default function Settings() {
  const { profile, update } = useProfile()
  return (
    <Screen title="Settings">
      <VoiceToggle />
      <label className="field">
        Language
        <select value={profile.language} onChange={(e) => update({ language: e.target.value as typeof profile.language })}>
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </label>
      <Card to="/reminders" label="Reminders">
        Reminders
      </Card>
      <Card to="/setup/path" label="Change healing path">
        Change healing path
      </Card>
    </Screen>
  )
}
