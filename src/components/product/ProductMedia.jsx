import { productTitle } from '../../data/products.js';

/** A product colour's photo, square. */
export default function ProductMedia({ product, variant, loading = 'lazy', fetchPriority, className }) {
  const v = variant ?? product.variants[0];
  const label = `${productTitle(product)} water purifier in ${v.name}`;

  return (
    <img
      className={className}
      src={v.image}
      alt={label}
      width="960"
      height="960"
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  );
}

/** Warm the browser cache with every colour of a product, so switching colours doesn't flash. */
export function preloadVariants(product) {
  product.variants.forEach((v) => {
    new Image().src = v.image;
  });
}
