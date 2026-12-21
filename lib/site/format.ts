// Server-safe formatters (the client scripts have their own copy in js/utils.js).
const eur = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

export const formatEur = (v: number) => eur.format(v);
