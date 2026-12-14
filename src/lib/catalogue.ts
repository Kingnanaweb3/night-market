export type Product = {
  slug: string;
  name: string;
  /** Whole naira. */
  price: number;
  blurb: string;
  detail: string;
  /** Lamp colour for this item's chip and its product page wash. */
  accent: string;
  servedFrom: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: 'suya-wrap',
    name: 'Suya Wrap',
    price: 2500,
    blurb: 'Grilled beef, yaji, red onion, soft flatbread',
    detail:
      'Beef off the grill at the front of the stall, dusted twice with yaji, wrapped with raw onion and a squeeze of lime. Ask for extra pepper if you can take it.',
    accent: '#FF4D9D',
    servedFrom: '7pm',
  },
  {
    slug: 'jollof-bowl',
    name: 'Jollof Bowl',
    price: 3200,
    blurb: 'Party jollof, fried plantain, one boiled egg',
    detail:
      'Smoky at the bottom of the pot, which is the only part worth queueing for. Comes with three pieces of plantain and an egg that has seen better days but tastes correct.',
    accent: '#FFC24B',
    servedFrom: '6pm',
  },
  {
    slug: 'puff-puff',
    name: 'Puff-Puff, six',
    price: 1200,
    blurb: 'Fried to order, rolled in sugar',
    detail:
      'Six of them, hot enough to burn the roof of your mouth, which is how you know they are fresh. The sugar is not optional.',
    accent: '#F6A96B',
    servedFrom: '6pm',
  },
  {
    slug: 'peppered-snail',
    name: 'Peppered Snail',
    price: 5400,
    blurb: 'Slow-cooked, scotch bonnet, onion rings',
    detail:
      'The expensive thing on the board, and the reason some people come. Cooked down for an hour before the stall opens.',
    accent: '#86F0C4',
    servedFrom: '8pm',
  },
  {
    slug: 'agege-and-egg',
    name: 'Agege Bread & Egg',
    price: 1500,
    blurb: 'Soft white bread, fried egg, sardine optional',
    detail:
      'The 3am order. Bread pressed on the griddle until the edges go gold, egg fried hard, wrapped in paper and handed over without ceremony.',
    accent: '#C9B6FF',
    servedFrom: 'all night',
  },
  {
    slug: 'chapman',
    name: 'Chapman',
    price: 1800,
    blurb: 'Over ice, cucumber, bitters',
    detail:
      'Red, sweet, faintly bitter, and colder than anything else here. Served in a bottle you give back.',
    accent: '#FF6B6B',
    servedFrom: 'all night',
  },
];

export function findProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
