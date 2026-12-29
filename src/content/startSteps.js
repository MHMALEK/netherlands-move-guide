/** The settle-in steps on the landing page, in order. `title` is the step's title in Sanity. */
export const START_STEPS = [
  { title: 'Visa / permit status', detail: 'Your right to stay, before you book travel' },
  { title: 'Municipality registration', detail: 'In person, at the municipality where you live' },
  { title: 'BSN', detail: 'The number the rest of the steps need' },
  { title: 'DigiD', detail: 'Your login for government websites' },
  { title: 'Get Dutch health insurance', detail: 'Then a GP, and daily life' },
]

/** The stored step behind a row, or null while it is loading or if it was renamed. */
export function findStartStep(row, steps) {
  return (steps ?? []).find((step) => String(step.title ?? '').trim() === row.title) ?? null
}
