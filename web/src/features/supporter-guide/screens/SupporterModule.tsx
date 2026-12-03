// /supporter/:moduleId — One module: read or listen
// Replace the placeholder with the real screen. Spec: ../README.md
import { Placeholder, Screen } from '@shared/ui/ui'
import { useT } from '@shared/i18n/i18n'
import { strings } from '../i18n'

export default function SupporterModule() {
  const t = useT(strings)
  return (
    <Screen title={t('title')}>
      <Placeholder feature="supporter-guide">
        <span>One module: read or listen</span>
      </Placeholder>
    </Screen>
  )
}
