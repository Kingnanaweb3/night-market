import Link from 'next/link';

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <main className="done" data-testid="order-confirmation">
      <h1>Order in</h1>
      <p className="standfirst">
        The stall has it. Come to stall 14 and give this number.
      </p>
      <p className="product-price mono" data-testid="order-id">{id}</p>
      <Link href="/" className="btn">Back to the board</Link>
    </main>
  );
}
