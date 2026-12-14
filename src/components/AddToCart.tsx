'use client';

import { useState } from 'react';
import { useCart } from '@/lib/cart';

export function AddToCart(props: { slug: string; name: string; price: number }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <div>
      <button
        className="btn"
        data-testid="add-to-cart"
        onClick={() => {
          add({ slug: props.slug, name: props.name, price: props.price });
          setAdded(true);
        }}
      >
        Add to cart
      </button>
      {added && <p className="note">Added. It&rsquo;s in your cart.</p>}
    </div>
  );
}
