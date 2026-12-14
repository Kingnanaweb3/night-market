# Night Market

A late-night food stall in Lagos that takes orders on the web. It exists to be
broken on purpose, so Fixloop has something real to notice, diagnose and fix.

Open all night — which is the point. When checkout dies at 3am on a shop whose
whole promise is being open at 3am, the stakes need no narration.

## Running it

```bash
cp .env.example .env.local
npm install
npm run typecheck && npm test
npm run dev
```

### On Vercel

Set all three variables from `.env.example` in the project's environment
settings. They are `NEXT_PUBLIC_*`, so they are baked in at build time: if
they are missing when Vercel builds, `/cart` returns a 500. That is the same
mechanism bug 02 uses.

## What the test shopper walks

Fixloop's checker drives these hooks and **stops before payment**, so it never
places a real order:

| Hook | Where |
|---|---|
| `product-card` | a row on the board |
| `product-price` | product page |
| `add-to-cart` | product page |
| `cart-count` | header, once the cart has something in it |
| `cart-link` | header |
| `cart-total` | cart page |
| `checkout-button` | cart page |
| `payment-form` | checkout page |
| `pay-button` | checkout page — must be visible, never clicked |

## Breaking it on purpose

```bash
node bugs/break.mjs              # list the ten bugs
node bugs/break.mjs 04           # branch bug/04-price-nan, applied and committed
node bugs/break.mjs 04 --here    # apply on this branch, no commit
git checkout main                # undo
```

Each bug is one exact string swap in one file, so the shop always returns to
clean. Six of the ten break the shopper's walk at a different step; the other
two are caught by the test suite rather than by the walk, and that difference
is reported honestly in the results rather than hidden.

## Why the build ignores type errors

`next.config.ts` turns off the typecheck during `next build`, like plenty of
small shops that ship without CI. It is also what makes the demo honest: six
of the ten bugs are type errors, and with the check on, the build would simply
fail and Vercel would keep serving the last good version. The shop would never
break, and there would be nothing for Fixloop to find. With it off, a bad
change reaches the live site — which is the situation Fixloop exists for.

`npm run typecheck` still runs the full check, and it is the thing to run
before a real change.

## Design

Night palette with amber and pink lamplight. Bricolage Grotesque for the
display, Geist for text, Geist Mono for prices. The board is a menu board with
dot leaders rather than a grid of cards, and the only lit thing on the page is
the sign. One motion moment: the sign strikes once on load and never again,
and not at all when the browser asks for reduced motion.

## Not real

No payment provider is called and no card is charged. The order API stands in
for the kitchen's system and returns an order number.
