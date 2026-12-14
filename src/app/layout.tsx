import type { Metadata } from 'next';
import { Bricolage_Grotesque, Geist, Geist_Mono } from 'next/font/google';
import { CartProvider } from '@/lib/cart';
import { Header } from '@/components/Header';
import './globals.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'], variable: '--font-display', display: 'swap',
});
const body = Geist({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'Night Market — open all night',
  description: 'Late-night food in Lagos. Order now, collect at the stall.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} ${mono.variable}`}>
        <CartProvider>
          <div className="wrap">
            <Header />
            {children}
            <footer>
              Stall 14, under the bridge. Open every night until the pots are empty.
            </footer>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
