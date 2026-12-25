export const MINIMUM_AGE = 18;

/** Data de um `<input type="date">` (AAAA-MM-DD) que existe e já passou. */
export function isValidBirthDate(value: string, today = new Date()): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  return year >= 1900 && date.getMonth() === month - 1 && date.getDate() === day && date <= today;
}

export function hasMinimumAge(value: string, today = new Date()): boolean {
  const [year, month, day] = value.split("-").map(Number);
  const hadBirthday =
    today.getMonth() + 1 > month || (today.getMonth() + 1 === month && today.getDate() >= day);
  return today.getFullYear() - year - (hadBirthday ? 0 : 1) >= MINIMUM_AGE;
}
