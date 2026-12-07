import purosisPuroPink from '../assets/images/products/purosis-puro-pink.webp';
import purosisCopperGold from '../assets/images/products/purosis-copper-gold.webp';
import purosisPremiumSilver from '../assets/images/products/purosis-premium-silver.webp';
import purosisMattGrey from '../assets/images/products/purosis-matt-grey.webp';
import purosisMattBlack from '../assets/images/products/purosis-matt-black.webp';
import purosisSpiritualGold from '../assets/images/products/purosis-spiritual-gold.webp';
import purosisAppleWhite from '../assets/images/products/purosis-apple-white.webp';
import puroaquaAppleWhite from '../assets/images/products/puroaqua-apple-white.webp';
import puroaquaPinkSilver from '../assets/images/products/puroaqua-pink-silver.webp';
import puroaquaBlackCopper from '../assets/images/products/puroaqua-black-copper.webp';
import puroaquaSkyBlue from '../assets/images/products/puroaqua-sky-blue.webp';
import puroaquaGreen from '../assets/images/products/puroaqua-green.webp';
import puroaquaLilac from '../assets/images/products/puroaqua-lilac.webp';
import rivaahSilver from '../assets/images/products/rivaah-metallic-silver.webp';
import rivaahEnergyBlue from '../assets/images/products/rivaah-energy-blue.webp';
import rivaahLavishDark from '../assets/images/products/rivaah-lavish-dark.webp';
import rivaahCandyWhite from '../assets/images/products/rivaah-candy-white.webp';
import pureWaterAquaC3 from '../assets/images/products/purewater-aqua-c3.webp';

/**
 * The purifier catalogue. Cards, the details dialog, the hero and the enquiry
 * form all read from this list, so edit products here only.
 *
 * Each product is one model; `variants` are its colours.
 *   swatch        CSS colour (or gradient for two-tone finishes) for the colour dot
 *   price         starting price for that colour, or null if not published yet
 *   image         photo of that colour (required: only list colours we have a photo of)
 *   note          optional line about that colour, shown in the details dialog
 * badge.tone      'gold' | 'blue' | 'dark'
 */
export const products = [
  {
    id: 'purosis-ro-alk',
    brand: 'Purosis',
    name: 'RO + Alkaline',
    tagline: 'Redefining Purity',
    badge: { label: 'Best Seller', tone: 'gold' },
    summary:
      'Puroaqua RO+ALK alkaline technology in a curved, wall-mount body, available in seven finishes.',
    description:
      'The Purosis RO+ALK pairs multi-stage RO purification with a Puroaqua alkaline cartridge for mineral-rich, healthy drinking water. Food-grade ABS body, 9-litre storage, and it mounts on the wall or sits on the counter.',
    tags: ['RO', 'Alkaline', 'TDS Control'],
    features: [
      'RO + Alkaline (RO+ALK) technology',
      'PuroAqua alkaline cartridge inside',
      'Multi-stage purification: sediment, carbon, RO, ALK',
      'TDS controller for mineral balance',
      '9-litre storage, 100% food-grade ABS plastic',
      'Table-top or wall mounting',
      'First-of-its-kind alkaline technology in India',
    ],
    variants: [
      { id: 'puro-pink', name: 'Puro Pink', swatch: '#c9958f', price: 12999, image: purosisPuroPink },
      { id: 'copper-gold', name: 'Copper Gold', swatch: '#c48f69', price: null, image: purosisCopperGold },
      { id: 'premium-silver', name: 'Premium Silver', swatch: '#a6a4a0', price: 12499, image: purosisPremiumSilver },
      { id: 'matt-grey', name: 'Matt Grey', swatch: '#626163', price: 11999, image: purosisMattGrey },
      { id: 'matt-black', name: 'Matt Black', swatch: '#29292a', price: null, image: purosisMattBlack },
      { id: 'spiritual-gold', name: 'Spiritual Gold', swatch: '#b0925f', price: null, image: purosisSpiritualGold },
      { id: 'apple-white', name: 'Apple White', swatch: '#f3f5f8', price: null, image: purosisAppleWhite },
    ],
  },
  {
    id: 'puroaqua-plus',
    brand: 'Purosis',
    name: 'Puroaqua Plus',
    tagline: 'Front access · Smart tank cleaning',
    badge: { label: 'New Arrival', tone: 'blue' },
    summary:
      'Slim RO+ALK purifier with front-side filter access and smart tank cleaning, in six two-tone finishes.',
    description:
      'Crafted for modern kitchens. Puroaqua Plus puts the filters behind the front panel, so servicing is effortless, and smart tank cleaning keeps stored water fresh. 14-litre storage with Puroaqua RO+ALK alkaline technology.',
    tags: ['RO+ALK', 'Front Access', 'Smart Clean'],
    features: [
      'RO + ALK alkaline technology',
      'Front-side filter access for easy servicing',
      'Smart tank cleaning',
      '14-litre storage, 100% food-grade ABS plastic',
      'Purifying, power and tank-full indicators',
      'Slim two-tone body for modern kitchens',
    ],
    variants: [
      {
        id: 'apple-white',
        name: 'Apple White · Matt Black',
        swatch: 'linear-gradient(135deg, #f6f6f6 50%, #1f1f21 50%)',
        price: 13999,
        image: puroaquaAppleWhite,
      },
      {
        id: 'pink-silver',
        name: 'Puro Pink · Silver',
        swatch: 'linear-gradient(135deg, #eab3b4 50%, #c5c7ca 50%)',
        price: null,
        image: puroaquaPinkSilver,
      },
      {
        id: 'black-copper',
        name: 'Matt Black · Copper',
        swatch: 'linear-gradient(135deg, #252527 50%, #c48f69 50%)',
        price: null,
        image: puroaquaBlackCopper,
        note: 'Copper-class finish on the tap and trims.',
      },
      { id: 'sky-blue', name: 'Sky Blue', swatch: '#b3c5d4', price: null, image: puroaquaSkyBlue },
      { id: 'forest-green', name: 'Forest Green', swatch: '#5e997f', price: null, image: puroaquaGreen },
      { id: 'lavender', name: 'Lavender', swatch: '#c5aeca', price: null, image: puroaquaLilac },
    ],
  },
  {
    id: 'innovica-rivaah',
    brand: 'Aqua Innovica',
    maker: 'Nile',
    name: 'Rivaah Series',
    tagline: 'Zinc + Copper + Alkaline',
    badge: { label: 'Premium', tone: 'dark' },
    summary:
      'The Zinc + Copper + Alkaline immunity trio with a dust-proof quality filter, in four finishes.',
    description:
      'The Rivaah Series by Nile combines a premium cabinet with the Zinc + Copper + Alkaline immunity trio and Add Mineral technology, behind a dust-proof quality filter. Clear indicators show power, tank-full and purifying status.',
    tags: ['Zinc', 'Copper', 'Alkaline', 'Dust-Proof'],
    features: [
      'Zinc + Copper + Alkaline 3-in-1',
      'Quality filter with dust-proof design',
      'Add Mineral technology',
      'Power ON/OFF and Tank Full indicators',
      'Purifying status display',
      'Clear front tank, so you can see the water level',
    ],
    variants: [
      { id: 'metallic-silver', name: 'Metallic Silver', swatch: '#b4b5b7', price: 15499, image: rivaahSilver },
      {
        id: 'energy-blue',
        name: 'Metallic Energy Blue',
        swatch: '#7584ad',
        price: 12999,
        image: rivaahEnergyBlue,
      },
      {
        id: 'lavish-dark',
        name: 'Lavish Dark Edition',
        swatch: 'linear-gradient(135deg, #3a3b3e 62%, #d79f84 62%)',
        price: 16999,
        image: rivaahLavishDark,
        note: 'Gunmetal body with a rose-gold accent bar.',
      },
      {
        id: 'candy-white',
        name: 'Candy White · Aqua',
        swatch: 'linear-gradient(135deg, #f6f7f8 50%, #46aaaf 50%)',
        price: 13499,
        image: rivaahCandyWhite,
      },
    ],
  },
  {
    id: 'purewater-aqua-c3',
    brand: 'Pure Water',
    name: 'Aqua C3',
    tagline: 'LED digital display',
    badge: { label: 'In store', tone: 'blue' },
    summary:
      'Multi-stage purifier that retains essential minerals, with an LED display and filter-change indicator.',
    description:
      'A compact multi-stage water purification system with an LED digital display for tank-full, power and purification status, plus an advanced filter-change indicator so you know exactly when a service is due.',
    tags: ['Multi-stage', 'Minerals', 'LED Display'],
    features: [
      'Multi-stage water purification system',
      'Retains essential minerals',
      'LED digital display: tank full, power, purification',
      'Advanced filter-change indicator',
    ],
    variants: [{ id: 'white', name: 'White', swatch: '#f2f2ef', price: null, image: pureWaterAquaC3 }],
  },
];

export const productById = (id) => products.find((p) => p.id === id);

export const variantOf = (product, variantId) =>
  product.variants.find((v) => v.id === variantId) ?? product.variants[0];

/** Lowest published price across a product's colours, or null. */
export const startingPrice = (product) => {
  const prices = product.variants.map((v) => v.price).filter((p) => p != null);
  return prices.length ? Math.min(...prices) : null;
};

export const brandLabel = (product) =>
  product.maker ? `${product.brand} · by ${product.maker}` : product.brand;

/** "Purosis RO + Alkaline", "Aqua Innovica Rivaah Series" */
export const productTitle = (product) => `${product.brand} ${product.name}`;

/** Total number of colour options across the catalogue. */
export const colourCount = products.reduce((n, p) => n + p.variants.length, 0);
