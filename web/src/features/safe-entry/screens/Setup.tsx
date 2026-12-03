// Onboarding after the first PIN: language → door → (survivor) faith path → first-step question.
import { useNavigate } from 'react-router-dom'
import { useProfile, type FaithPath } from '@shared/profile/profile'
import { LANGUAGES, useT } from '@shared/i18n/i18n'
import { Button, Card, Screen } from '@shared/ui/ui'
import { strings } from '../i18n'

export function Language() {
  const { update } = useProfile()
  const navigate = useNavigate()
  const t = useT(strings)
  return (
    <Screen title={t('chooseLanguage')}>
      {LANGUAGES.map((l) => (
        <Button
          key={l.code}
          variant="secondary"
          block
          onClick={async () => {
            await update({ language: l.code })
            navigate('/setup/door')
          }}
        >
          {l.label}
        </Button>
      ))}
    </Screen>
  )
}

export function Door() {
  const { update } = useProfile()
  const navigate = useNavigate()
  const t = useT(strings)
  return (
    <Screen title={t('whoTitle')}>
      <button
        className="card"
        style={{ textAlign: 'left', border: 0 }}
        onClick={async () => {
          await update({ door: 'survivor' })
          navigate('/setup/path')
        }}
      >
        <h2>{t('survivor')}</h2>
        <p className="muted">{t('survivorHint')}</p>
      </button>
      <button
        className="card"
        style={{ textAlign: 'left', border: 0 }}
        onClick={async () => {
          await update({ door: 'supporter', onboarded: true })
          navigate('/supporter', { replace: true })
        }}
      >
        <h2>{t('supporter')}</h2>
        <p className="muted">{t('supporterHint')}</p>
      </button>
    </Screen>
  )
}

const PATHS: FaithPath[] = ['orthodox', 'muslim', 'protestant', 'catholic', 'neutral']

export function Path() {
  const { update } = useProfile()
  const navigate = useNavigate()
  const t = useT(strings)
  return (
    <Screen title={t('pathTitle')}>
      <p className="muted">{t('pathHint')}</p>
      {PATHS.map((p) => (
        <Button
          key={p}
          variant="secondary"
          block
          onClick={async () => {
            await update({ faithPath: p })
            navigate('/setup/first-step')
          }}
        >
          {t(p)}
        </Button>
      ))}
    </Screen>
  )
}

export function FirstStep() {
  const { update } = useProfile()
  const navigate = useNavigate()
  const t = useT(strings)
  const done = async (answer: 'recent' | 'not_recent' | 'skipped') => {
    await update({ firstStep: answer, onboarded: true })
    navigate(answer === 'recent' ? '/urgent-care' : '/home', { replace: true })
  }
  return (
    <Screen title={t('firstStepTitle')}>
      <Card soft>
        <p>{t('firstStepQ')}</p>
      </Card>
      <Button block onClick={() => done('recent')}>
        {t('yes')}
      </Button>
      <Button variant="secondary" block onClick={() => done('not_recent')}>
        {t('no')}
      </Button>
      <Button variant="ghost" block onClick={() => done('skipped')}>
        {t('skip')}
      </Button>
    </Screen>
  )
}
