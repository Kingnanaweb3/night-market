import { describe, expect, it } from 'vitest';
import {
  COUPONS, discountFor, findCoupon, formatPrice, lineTotal, orderTotal, subtotal,
  type CartLine,
} from '../src/lib/price';

const suya: CartLine = { slug: 'suya-wrap', name: 'Suya Wrap', price: 2500, qty: 2 };
const chapman: CartLine = { slug: 'chapman', name: 'Chapman', price: 1800, qty: 1 };

describe('formatPrice', () => {
  it('shows whole naira with a separator', () => {
    expect(formatPrice(2500)).toBe('₦2,500');
    expect(formatPrice(0)).toBe('₦0');
  });

  it('refuses to render a number a shopper must never see', () => {
    expect(() => formatPrice(NaN)).toThrow();
    expect(() => formatPrice(Infinity)).toThrow();
  });
});

describe('line and cart maths', () => {
  it('multiplies price by quantity', () => {
    expect(lineTotal(suya)).toBe(5000);
  });

  it('adds the lines up', () => {
    expect(subtotal([suya, chapman])).toBe(6800);
  });

  it('treats an empty cart as zero, not a crash', () => {
    expect(subtotal([])).toBe(0);
  });
});

describe('coupons', () => {
  it('finds a code whatever the case or spacing', () => {
    expect(findCoupon('  nightowl ')?.code).toBe('NIGHTOWL');
  });

  it('takes a percentage off', () => {
    expect(discountFor(findCoupon('NIGHTOWL'), 6800)).toBe(680);
  });

  it('takes a flat amount off', () => {
    expect(discountFor(findCoupon('FIRST500'), 6800)).toBe(500);
  });

  it('does not apply below the minimum subtotal', () => {
    expect(discountFor(findCoupon('FIRST500'), 1500)).toBe(0);
  });

  it('never discounts more than the cart is worth', () => {
    for (const coupon of COUPONS) {
      expect(discountFor(coupon, 100)).toBeLessThanOrEqual(100);
    }
  });

  it('is zero when no coupon is given', () => {
    expect(discountFor(undefined, 6800)).toBe(0);
  });
});

describe('orderTotal', () => {
  it('discounts before the service charge, not after', () => {
    const t = orderTotal({
      lines: [suya, chapman], coupon: findCoupon('NIGHTOWL'), servicePercent: 5,
    });
    expect(t.subtotal).toBe(6800);
    expect(t.discount).toBe(680);
    expect(t.service).toBe(306); // 5% of 6120, not of 6800
    expect(t.total).toBe(6426);
  });

  it('is never negative', () => {
    const t = orderTotal({
      lines: [{ slug: 'x', name: 'x', price: 100, qty: 1 }],
      coupon: findCoupon('FIRST500'),
      servicePercent: 5,
    });
    expect(t.total).toBeGreaterThanOrEqual(0);
  });
});
