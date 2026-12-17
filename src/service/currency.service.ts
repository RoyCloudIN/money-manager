export function getCurrencySymbol(): string {
  return "₹";
}

export function formatCurrency(amount: number): string {
  return `${getCurrencySymbol()}${amount.toLocaleString("en-IN")}`;
}
