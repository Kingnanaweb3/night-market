import { CartClient } from '@/components/CartClient';

// Rendered per request, not at build time: the cart depends on what the
// shopper has in it and on the service charge from the environment.
export const dynamic = 'force-dynamic';

export default function CartPage() {
  return <CartClient />;
}
