/** Formate un prix en dirhams marocains : 1290 -> "1 290 DH". */
export function formatMAD(amount: number): string {
  const formatted = new Intl.NumberFormat('fr-FR', {
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace(/[\u202f\u00a0]/g, ' ')
  return `${formatted} DH`
}
