// /supporter — Modules: listen without blame, what not to say, helping her get care, looking after yourself
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function SupporterHome() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="supporter-guide">
        <span>Modules: listen without blame, what not to say, helping her get care, looking after yourself</span>
      </Placeholder>
    </Screen>
  )
}
