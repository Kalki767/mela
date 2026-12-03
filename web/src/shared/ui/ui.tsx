// Shared building blocks so features look like one app. Add here only by agreement;
// feature-specific components stay inside the feature folder.
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Screen({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <main className="screen stack" aria-label={title}>
      {title && <h1>{title}</h1>}
      {children}
    </main>
  )
}

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'

export function Button({
  variant = 'primary',
  block,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; block?: boolean }) {
  const v = variant === 'primary' ? '' : variant
  return <button className={`btn ${v} ${block ? 'block' : ''} ${className}`} {...rest} />
}

export function LinkButton({ to, variant = 'primary', children }: { to: string; variant?: Variant; children: ReactNode }) {
  const v = variant === 'primary' ? '' : variant
  return (
    <Link className={`btn ${v}`} to={to}>
      {children}
    </Link>
  )
}

export function Card({ to, soft, children, label }: { to?: string; soft?: boolean; children: ReactNode; label?: string }) {
  const cls = `card ${soft ? 'soft' : ''}`
  return to ? (
    <Link className={cls} to={to} aria-label={label}>
      {children}
    </Link>
  ) : (
    <section className={cls} aria-label={label}>
      {children}
    </section>
  )
}

/** Marks a screen that is still to be built. Delete it when your screen is real. */
export function Placeholder({ feature, children }: { feature: string; children?: ReactNode }) {
  return (
    <div className="placeholder stack">
      <strong>To build: {feature}</strong>
      <span className="muted">See src/features/{feature}/README.md</span>
      {children}
    </div>
  )
}
