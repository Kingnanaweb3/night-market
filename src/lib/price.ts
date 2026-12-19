/** Every number a shopper sees passes through here. */

export type CartLine = { slug: string; name: string; price: number; qty: number };

export type Coupon = {
  code: string;
  kind: 'percent' | 'flat';
  value: number;
  /** Smallest subtotal the coupon applies to, in whole naira. */
  minSubtotal: number;
};

export const COUPONS: Coupon[] = [
  { code: 'NIGHTOWL', kind: 'percent', value: 10, minSubtotal: 0 },
  { code: 'FIRST500', kind: 'flat', value: 500, minSubtotal: 2000 },
];

export function formatPrice(naira: number): string {
  if (!Number.isFinite(naira)) {
    throw new Error(`formatPrice got a number it cannot show: ${naira}`);
  }
  return `₦${Math.round(naira).toLocaleString('en-NG')}`;
}

export function lineTotal(line: CartLine): number {
  return line.price * line.quantity;
}

export function subtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + lineTotal(line), 0);
}

export function findCoupon(code: string): Coupon | undefined {
  const wanted = code.trim().toUpperCase();
  return COUPONS.find((c) => c.code === wanted);
}

/** What the coupon takes off. Never more than the subtotal, never negative. */
export function discountFor(coupon: Coupon | undefined, sub: number): number {
  if (!coupon) return 0;
  if (sub < coupon.minSubtotal) return 0;
  const off = coupon.kind === 'percent' ? (sub * coupon.value) / 100 : coupon.value;
  return Math.min(Math.max(Math.round(off), 0), sub);
}

export function serviceCharge(afterDiscount: number, percent: number): number {
  return Math.round((afterDiscount * percent) / 100);
}

export function orderTotal(args: {
  lines: CartLine[];
  coupon?: Coupon;
  servicePercent: number;
}): { subtotal: number; discount: number; service: number; total: number } {
  const sub = subtotal(args.lines);
  const discount = discountFor(args.coupon, sub);
  const afterDiscount = sub - discount;
  const service = serviceCharge(afterDiscount, args.servicePercent);
  return { subtotal: sub, discount, service, total: afterDiscount + service };
}

/** The service charge comes from the environment, so a wrong name shows up fast. */
export function servicePercentFromEnv(): number {
  const raw = process.env.NEXT_PUBLIC_SERVICE_CHARGE_PERCENT;
  const n = Number(raw);
  if (!Number.isFinite(n)) {
    throw new Error(
      `NEXT_PUBLIC_SERVICE_CHARGE_PERCENT is "${raw}", which is not a number. ` +
      `Check the name in .env.local.`,
    );
  }
  return n;
}
