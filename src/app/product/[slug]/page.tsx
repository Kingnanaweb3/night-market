import { notFound } from 'next/navigation';
import { PRODUCTS, findProduct } from '@/lib/catalogue';
import { formatPrice } from '@/lib/price';
import { AddToCart } from '@/components/AddToCart';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  return (
    <main className="product">
      <div className="product-grid">
        <div className="slab" style={{ background: product.accent }}>
          <span className="slab-letter" aria-hidden="true">{product.name.charAt(0)}</span>
        </div>

        <div>
          <h1>{product.name}</h1>
          <p className="product-price mono" data-testid="product-price">
            {formatPrice(product.price)}
          </p>
          <p className="product-detail">{product.detail}</p>
          <p className="served">Served from {product.servedFrom}</p>

          <AddToCart
            slug={product.slug}
            name={product.name}
            price={product.price}
          />
        </div>
      </div>
    </main>
  );
}
