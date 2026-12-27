export function formatEuro(amount: number) {
  return `${amount.toFixed(2).replace('.', ',')} €`
}
