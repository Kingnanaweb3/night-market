import { NextResponse } from 'next/server';
import { findCoupon, orderTotal, type CartLine } from '@/lib/price';

export const runtime = 'nodejs';

type Body = {
  lines: CartLine[];
  couponCode: string | null;
  customerName: string;
  phone: string;
};

/** Stands in for the kitchen's order system. No payment provider is called. */
export async function POST(req: Request) {
  const body = (await req.json()) as Partial<Body>;

  if (!Array.isArray(body.lines) || body.lines.length === 0) {
    return NextResponse.json({ error: 'No items in the order' }, { status: 400 });
  }
  if (!body.customerName || !body.phone) {
    return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
  }

  const servicePercent = Number(process.env.NEXT_PUBLIC_SERVICE_CHARGE_PERCENT ?? 5);
  const totals = orderTotal({
    lines: body.lines,
    coupon: findCoupon(body.couponCode ?? ''),
    servicePercent,
  });

  const id = `NM-${Date.now().toString(36).toUpperCase()}`;
  const readyInMinutes = 12 + body.lines.length * 2;

  return NextResponse.json({
    id,
    total: totals.total,
    customerName: body.customerName,
    readyInMinutes,
  });
}
