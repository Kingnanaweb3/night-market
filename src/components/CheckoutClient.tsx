'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart } from '@/lib/cart';
import { findCoupon, formatPrice, orderTotal, servicePercentFromEnv } from '@/lib/price';

function Checkout() {
  const { lines, clear, ready } = useCart();
  const router = useRouter();
  const params = useSearchParams();
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const coupon = findCoupon(params.get('coupon') ?? '');
  const totals = orderTotal({ lines, coupon, servicePercent: servicePercentFromEnv() });

  async function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPlacing(true);
    setError(null);

    const form = new FormData(event.currentTarget);
    const res = await fetch('/api/order', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        lines,
        couponCode: coupon?.code ?? null,
        customerName: form.get('name'),
        phone: form.get('phone'),
      }),
    });

    if (!res.ok) {
      setPlacing(false);
      setError('That did not go through. Nothing has been charged — try again.');
      return;
    }

    const order = (await res.json()) as { id: string };
    clear();
    router.push(`/order/${order.id}`);
  }

  if (!ready) return <main className="page"><h1>Checkout</h1></main>;

  if (lines.length === 0) {
    return (
      <main className="page">
        <h1>Nothing to pay for</h1>
        <p className="empty">Your cart is empty, so there is no order to place.</p>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>Checkout</h1>

      <div className="totals" style={{ marginLeft: 0, marginBottom: '1rem' }}>
        <div className="total-row grand">
          <span>To pay</span>
          <span className="mono">{formatPrice(totals.total)}</span>
        </div>
      </div>

      <form className="pay" onSubmit={placeOrder} data-testid="payment-form">
        <label>
          Name for the order
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone, so the stall can call you
          <input name="phone" required inputMode="tel" autoComplete="tel" />
        </label>
        <div className="pair">
          <label>
            Card number
            <input name="card" required inputMode="numeric" placeholder="4000 0000 0000 0000" />
          </label>
          <label>
            Expiry
            <input name="expiry" required placeholder="04 / 29" />
          </label>
        </div>

        <button className="btn btn-wide" data-testid="pay-button" disabled={placing}>
          {placing ? 'Placing your order…' : `Pay ${formatPrice(totals.total)}`}
        </button>

        {error && <p className="note bad">{error}</p>}

        <p className="fake">
          Demo shop. No card is charged and nothing is sent to a payment provider.
        </p>
      </form>
    </main>
  );
}

export function CheckoutClient() {
  return (
    <Suspense fallback={<main className="page"><h1>Checkout</h1></main>}>
      <Checkout />
    </Suspense>
  );
}
