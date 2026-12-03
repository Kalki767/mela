// Each feature keeps its own strings in its own i18n.ts, so nobody edits a shared file.
//
//   const strings = { en: { title: 'Journal' }, am: { title: 'ማስታወሻ' } } satisfies Dict
//   const t = useT(strings);  t('title')
//
// Missing translations fall back to English. Demo languages: English + Amharic.
// Afaan Oromoo (om) and Tigrinya (ti) are planned (decision #16).
import { useProfile, type Lang } from '../profile/profile'

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'am', label: 'አማርኛ' },
  { code: 'en', label: 'English' },
  { code: 'om', label: 'Afaan Oromoo' },
  { code: 'ti', label: 'ትግርኛ' },
]

type Strings = Record<string, string>
export type Dict = { en: Strings } & Partial<Record<Exclude<Lang, 'en'>, Strings>>

export function translate<D extends Dict>(dict: D, lang: Lang, key: keyof D['en'] & string): string {
  return (dict as Partial<Record<Lang, Strings>>)[lang]?.[key] ?? dict.en[key] ?? key
}

export function useT<D extends Dict>(dict: D) {
  const { profile } = useProfile()
  return (key: keyof D['en'] & string) => translate(dict, profile.language, key)
}
