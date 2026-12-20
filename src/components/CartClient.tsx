'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '@/lib/cart';
import {
  findCoupon, formatNaira as formatPrice, lineTotal, orderTotal, servicePercentFromEnv, type Coupon,
} from '@/lib/price';

export function CartClient() {
  const { lines, setQty, ready } = useCart();
  const router = useRouter();
  const [code, setCode] = useState('');
  const [coupon, setCoupon] = useState<Coupon | undefined>();
  const [note, setNote] = useState<{ text: string; bad: boolean } | null>(null);

  const servicePercent = servicePercentFromEnv();
  const totals = orderTotal({ lines, coupon, servicePercent });

  function applyCode() {
    const found = findCoupon(code);
    if (!found) {
      setCoupon(undefined);
      setNote({ text: `No coupon called "${code.trim()}".`, bad: true });
      return;
    }
    if (totals.subtotal < found.minSubtotal) {
      setCoupon(undefined);
      setNote({
        text: `${found.code} needs a subtotal of at least ${formatPrice(found.minSubtotal)}.`,
        bad: true,
      });
      return;
    }
    setCoupon(found);
    setNote({ text: `${found.code} applied.`, bad: false });
  }

  if (!ready) return <main className="page"><h1>Your cart</h1></main>;

  if (lines.length === 0) {
    return (
      <main className="page">
        <h1>Your cart is empty</h1>
        <p className="empty">
          Nothing in here yet. The board is still up and the grill is still on.
        </p>
        <Link href="/" className="btn">See tonight&rsquo;s board</Link>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>Your cart</h1>

      <ul className="lines">
        {lines.map((line) => (
          <li className="line" key={line.slug}>
            <div>
              <div className="line-name">{line.name}</div>
              <div className="line-sub mono">{formatPrice(line.price)} each</div>
            </div>
            <div className="qty">
              <button onClick={() => setQty(line.slug, line.qty - 1)} aria-label={`One fewer ${line.name}`}>−</button>
              <span className="mono">{line.qty}</span>
              <button onClick={() => setQty(line.slug, line.qty + 1)} aria-label={`One more ${line.name}`}>+</button>
            </div>
            <div className="mono">{formatPrice(lineTotal(line))}</div>
          </li>
        ))}
      </ul>

      <div className="cart-foot">
        <div>
          <div className="coupon">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Coupon code"
          aria-label="Coupon code"
          data-testid="coupon-input"
        />
            <button onClick={applyCode} data-testid="apply-coupon">Apply</button>
          </div>
          {note && <p className={note.bad ? 'note bad' : 'note'}>{note.text}</p>}
        </div>

        <div className="totals">
        <div className="total-row">
          <span>Subtotal</span><span className="mono">{formatPrice(totals.subtotal)}</span>
        </div>
        {totals.discount > 0 && (
          <div className="total-row">
            <span>{coupon?.code}</span>
            <span className="mono">−{formatPrice(totals.discount)}</span>
          </div>
        )}
        <div className="total-row">
          <span>Service, {servicePercent}%</span>
          <span className="mono">{formatPrice(totals.service)}</span>
        </div>
        <div className="total-row grand">
          <span>Total</span>
          <span className="mono" data-testid="cart-total">{formatPrice(totals.total)}</span>
        </div>

        <button
          className="btn btn-wide"
          data-testid="checkout-button"
            onClick={() => router.push(coupon ? `/checkout?coupon=${coupon.code}` : '/checkout')}
          >
            Go to checkout
          </button>
        </div>
      </div>
    </main>
  );
}
