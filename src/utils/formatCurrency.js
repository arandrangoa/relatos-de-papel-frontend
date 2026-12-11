const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

export function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}