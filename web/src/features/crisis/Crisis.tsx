// "I'm not safe right now": always-visible button + full-screen help.
// Basic working version: owner polishes the look, wording and the "I'm safe now" follow-up.
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, publicApi } from '@shared/api/client'
import type { CrisisResult } from '@shared/api/types'
import { emit } from '@shared/events'
import { Button, Screen } from '@shared/ui/ui'
import { CONTACTS } from './contacts'

export function CrisisButton() {
  const navigate = useNavigate()
  return (
    <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, padding: 12, background: 'var(--cream)', zIndex: 40 }}>
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <Button variant="danger" block onClick={() => navigate('/crisis')}>
          I'm not safe right now
        </Button>
      </div>
    </div>
  )
}

export function CrisisScreen() {
  const navigate = useNavigate()
  const [online, setOnline] = useState<boolean | null>(null)
  const [result, setResult] = useState<CrisisResult | null>(null)
  const [offline, setOffline] = useState(!navigator.onLine)

  useEffect(() => {
    publicApi<{ counsellorOnline: boolean }>('/api/crisis/status')
      .then((s) => setOnline(s.counsellorOnline))
      .catch(() => setOffline(true))
  }, [])

  async function talkNow() {
    try {
      const r = await api<CrisisResult>('POST', '/api/crisis')
      setResult(r)
      emit('crisis.raised', { counsellorOnline: r.counsellorOnline })
      if (r.session) navigate(`/talk/${r.session.id}`)
    } catch {
      setOffline(true)
    }
  }

  return (
    <Screen title="You are not alone">
      {!offline && online && !result && (
        <Button block onClick={talkNow}>
          Talk to a counsellor now
        </Button>
      )}
      {(offline || online === false) && (
        <p className="muted">No counsellor is online right now. Please call one of these numbers. A counsellor will follow up with you.</p>
      )}
      {CONTACTS.map((c) => (
        <a key={c.label + c.number} className="card row" href={c.confirmed ? `tel:${c.number}` : undefined} style={{ justifyContent: 'space-between' }}>
          <span>
            <strong>{c.label}</strong>
            <br />
            <span className="muted">{c.note}</span>
          </span>
          <span style={{ fontSize: 22 }}>{c.number}</span>
        </a>
      ))}
      <Button variant="ghost" block onClick={() => navigate(-1)}>
        I'm safe now
      </Button>
    </Screen>
  )
}
