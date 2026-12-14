import Link from 'next/link';
import { PRODUCTS } from '@/lib/catalogue';
import { formatPrice } from '@/lib/price';
import { Clock } from '@/components/Clock';

export default function BoardPage() {
  const city = process.env.NEXT_PUBLIC_STORE_CITY ?? 'Lagos';

  return (
    <main>
      <section className="hero">
        <h1 className="sign">open all night</h1>
        <p className="open">
          <span className="bulb" aria-hidden="true" />
          Serving now in {city} · <Clock />
        </p>
        <p className="standfirst">
          Order from the board, pay on your phone, collect at the stall. No queue,
          no waiting in the cold.
        </p>
      </section>

      <section aria-labelledby="board-title">
        <div className="board-head">
          <h2 id="board-title" style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--paper)' }}>
            Tonight&rsquo;s board
          </h2>
          <span>six things, until they run out</span>
        </div>

        <ul className="board">
          {PRODUCTS.map((p) => (
            <li key={p.slug}>
              <Link href={`/product/${p.slug}`} className="row" data-testid="product-card">
                <span className="chip" style={{ background: p.accent }} aria-hidden="true" />
                <span className="row-name">{p.name}</span>
                <span className="leader" aria-hidden="true" />
                <span className="row-price mono">{formatPrice(p.price)}</span>
                <span className="row-blurb">{p.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
