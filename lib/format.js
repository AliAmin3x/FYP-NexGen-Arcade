const pkr = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

export function formatPrice(value) {
  const n = Number(value) || 0;
  return n === 0 ? "Free" : `Rs ${pkr.format(n)}`;
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" });
}
