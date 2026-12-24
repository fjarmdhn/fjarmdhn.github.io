export const CAREER_START = new Date('2023-06-01')

/** Whole years elapsed between two dates. */
export function yearsSince(start: Date, now: Date): number {
  let years = now.getFullYear() - start.getFullYear()
  const beforeAnniversary =
    now.getMonth() < start.getMonth() || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate())
  if (beforeAnniversary) years -= 1
  return Math.max(0, years)
}
