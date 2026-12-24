import { clampQuantity, getQuote } from './pricing';

describe('getQuote', () => {
  it('charges no set-up fee without a logo', () => {
    const quote = getQuote(10, 850, null);
    expect(quote).toMatchObject({ products: 8500, printing: 0, setup: 0, total: 8500 });
  });

  it('discounts products and printing but not set-up', () => {
    const quote = getQuote(100, 600, 90);
    expect(quote.percentOff).toBe(10);
    expect(quote.discount).toBe(6900);
    expect(quote.total).toBe(60000 + 9000 + 3500 - 6900);
  });

  it('changes tier exactly on the boundary', () => {
    expect(getQuote(49, 450, null).percentOff).toBe(0);
    expect(getQuote(49, 450, null).nextTier).toEqual({ add: 1, percentOff: 5 });
    expect(getQuote(50, 450, null).percentOff).toBe(5);
    expect(getQuote(500, 450, null).nextTier).toBeNull();
  });
});

describe('clampQuantity', () => {
  it('keeps the quantity to whole numbers from 1 to 1,000', () => {
    expect([0, -5, NaN, 12.4, 5000].map(clampQuantity)).toEqual([1, 1, 1, 12, 1000]);
  });
});
