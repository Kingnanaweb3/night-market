'use client';

import Link from 'next/link';
import { useCart } from '@/lib/cart';

export function Header() {
  const { count } = useCart();
  const store = process.env.NEXT_PUBLIC_STORE_NAME ?? 'Night Market';

  return (
    <header className="top">
      <Link href="/" className="mark">
        {store.split(' ')[0]} <span>{store.split(' ').slice(1).join(' ')}</span>
      </Link>
      <nav>
        <Link href="/">Board</Link>
        <Link href="/cart" data-testid="cart-link">
          Cart
          {count > 0 && (
            <span className="count mono" data-testid="cart-count">{count}</span>
          )}
        </Link>
      </nav>
    </header>
  );
}
