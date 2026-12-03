// Emergency contacts are bundled in the app so they show offline (decision #14).
// TODO(owner): confirm every number and its hours before the demo (Task 7). Add the
// nearest one-stop centre per city. Keep this list short: 3–5 numbers.
export type Contact = { label: string; number: string; note: string; confirmed: boolean }

export const CONTACTS: Contact[] = [
  { label: 'GBV hotline', number: '7711', note: 'Free call', confirmed: false },
  { label: 'GBV hotline', number: '6388', note: 'Free call', confirmed: false },
  { label: 'Police', number: 'TO CONFIRM', note: 'Emergency', confirmed: false },
  { label: 'Nearest one-stop centre', number: 'TO CONFIRM', note: 'Medical care, counselling, legal help', confirmed: false },
]
