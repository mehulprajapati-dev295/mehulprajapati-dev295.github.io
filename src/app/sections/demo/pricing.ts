/** Made-up catalogue and prices. All amounts are in cents. */
export const PRODUCTS = [
  { id: 'tee', name: 'T-shirt', unit: 850 },
  { id: 'mug', name: 'Mug', unit: 600 },
  { id: 'tote', name: 'Tote bag', unit: 450 },
] as const;

export const PRINT_SIZES = [
  { id: 'small', name: 'Small', unit: 60, scale: 0.7 },
  { id: 'medium', name: 'Medium', unit: 90, scale: 1.05 },
  { id: 'large', name: 'Large', unit: 130, scale: 1.45 },
] as const;

export const SETUP_FEE = 3500;
export const MAX_QUANTITY = 1000;

const TIERS = [
  { from: 1, percentOff: 0 },
  { from: 50, percentOff: 5 },
  { from: 100, percentOff: 10 },
  { from: 250, percentOff: 15 },
  { from: 500, percentOff: 20 },
];

export interface Quote {
  products: number;
  printing: number;
  setup: number;
  percentOff: number;
  discount: number;
  total: number;
  perItem: number;
  nextTier: { add: number; percentOff: number } | null;
}

export function clampQuantity(value: number): number {
  return Number.isFinite(value) ? Math.min(MAX_QUANTITY, Math.max(1, Math.round(value))) : 1;
}

/** The volume discount covers products and printing, but not the one-off set-up fee. */
export function getQuote(quantity: number, unit: number, printUnit: number | null): Quote {
  const products = quantity * unit;
  const printing = quantity * (printUnit ?? 0);
  const setup = printUnit === null ? 0 : SETUP_FEE;
  const { percentOff } = TIERS.filter((tier) => quantity >= tier.from).at(-1)!;
  const discount = Math.round(((products + printing) * percentOff) / 100);
  const total = products + printing + setup - discount;
  const next = TIERS.find((tier) => tier.from > quantity);
  return {
    products,
    printing,
    setup,
    percentOff,
    discount,
    total,
    perItem: total / quantity,
    nextTier: next ? { add: next.from - quantity, percentOff: next.percentOff } : null,
  };
}
