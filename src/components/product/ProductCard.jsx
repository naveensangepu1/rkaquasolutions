import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { brandLabel, startingPrice, variantOf } from '../../data/products.js';
import { formatPrice } from '../../lib/utils.js';
import SwatchPicker from '../ui/SwatchPicker.jsx';
import ProductMedia, { preloadVariants } from './ProductMedia.jsx';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, onSelect }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const variant = variantOf(product, variantId);
  const from = startingPrice(product);
  const colours = product.variants.length;
  const preloaded = useRef(false);

  const warm = () => {
    if (preloaded.current) return;
    preloaded.current = true;
    preloadVariants(product);
  };

  return (
    <article className={styles.card} onPointerEnter={warm} onFocus={warm}>
      <div className={styles.media}>
        {product.badge && (
          <span className={styles.badge} data-tone={product.badge.tone}>
            {product.badge.label}
          </span>
        )}
        <ProductMedia product={product} variant={variant} className={styles.image} />
      </div>

      <div className={styles.body}>
        <div className={styles.colourRow}>
          {colours > 1 ? (
            <SwatchPicker
              className={styles.swatches}
              variants={product.variants}
              value={variantId}
              onChange={setVariantId}
              size={20}
              label={`${product.name} colours`}
              previewOnHover
            />
          ) : (
            <span className="swatch" style={{ '--swatch': variant.swatch, '--swatch-size': '20px' }} aria-hidden="true" />
          )}
          <span className={styles.colourName} aria-live="polite">
            {variant.name}
          </span>
        </div>

        <p className={styles.brand}>{brandLabel(product)}</p>
        <h3 className={styles.name}>
          {/* The button's ::after stretches over the whole card, so the entire card opens the details. */}
          <button type="button" className={styles.trigger} onClick={() => onSelect(product, variantId)}>
            {product.name}
          </button>
        </h3>
        <p className={styles.summary}>{product.summary}</p>
        <p className={styles.specs}>{product.tags.join(' · ')}</p>

        <div className={styles.footer}>
          <p className={styles.price}>
            {from ? (
              <>
                {formatPrice(from)}
                <small>onwards</small>
              </>
            ) : (
              <span className={styles.ask}>Ask for today’s price</span>
            )}
          </p>
          <span className={`link-arrow ${styles.more}`} aria-hidden="true">
            {colours > 1 ? `${colours} colours` : 'Details'} <ArrowRight />
          </span>
        </div>
      </div>
    </article>
  );
}
