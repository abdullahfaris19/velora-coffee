const numberFormatter = new Intl.NumberFormat('en-LK', {
  maximumFractionDigits: 0,
})

export function formatCurrency(amount) {
  return `Rs. ${numberFormatter.format(amount)}`
}