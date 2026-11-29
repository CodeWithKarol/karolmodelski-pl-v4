/** Polska odmiana rzeczownika po liczbie: 1 pytanie, 2 pytania, 5 pytań. */
export function pluralPl(
  count: number,
  one: string,
  few: string,
  many: string
) {
  const mod10 = count % 10
  const mod100 = count % 100

  if (count === 1) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}
