import { useLayoutEffect, useRef, useState } from 'react';
import { Check, House, Send, ShieldCheck, Wrench, X } from 'lucide-react';
import { brandLabel, productTitle, startingPrice, variantOf } from '../../data/products.js';
import { site, whatsappHref } from '../../data/site.js';
import { formatPrice } from '../../lib/utils.js';
import SwatchPicker from '../ui/SwatchPicker.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';
import ProductMedia, { preloadVariants } from './ProductMedia.jsx';
import styles from './ProductModal.module.css';

const assurances = [
  { icon: House, label: 'Free home demo' },
  { icon: Wrench, label: 'Same-day installation' },
  { icon: ShieldCheck, label: 'Genuine parts & service' },
];

/**
 * Product details in a native <dialog>: the browser handles focus trapping,
 * Escape-to-close and keeping the rest of the page inert.
 *
 * selection  { product, variantId, key } or null
 */
export default function ProductModal({ selection, onClose, onEnquire }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selection && !dialog.open) dialog.showModal();
    if (!selection && dialog.open) dialog.close();
  }, [selection]);

  const onBackdropClick = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="product-dialog-title"
      onClose={onClose}
      onClick={onBackdropClick}
    >
      {selection && (
        // Keyed by each opening, so the chosen colour resets to the one the visitor clicked
        <Details
          key={selection.key}
          product={selection.product}
          initialVariantId={selection.variantId}
          onClose={onClose}
          onEnquire={onEnquire}
        />
      )}
    </dialog>
  );
}

function Details({ product: p, initialVariantId, onClose, onEnquire }) {
  const [variantId, setVariantId] = useState(() => variantOf(p, initialVariantId).id);
  const variant = variantOf(p, variantId);
  const from = startingPrice(p);
  const multi = p.variants.length > 1;

  useLayoutEffect(() => preloadVariants(p), [p]);

  const whatsappMessage = `Hi ${site.name}! I'm interested in the ${productTitle(p)}${
    multi ? ` in ${variant.name}` : ''
  }. Please share the price and details.`;

  return (
    <div className={styles.panel}>
      <button type="button" className={styles.close} onClick={onClose} aria-label="Close details">
        <X size={20} aria-hidden="true" />
      </button>

      <div className={styles.media}>
        <ProductMedia product={p} variant={variant} loading="eager" />
      </div>

      <div className={styles.content}>
        <p className={styles.brand}>{brandLabel(p)}</p>
        <h2 id="product-dialog-title" className={styles.title}>
          {p.name}
        </h2>
        <p className={styles.tagline}>{p.tagline}</p>

        <div className={styles.priceRow}>
          <p className={styles.price}>
            {variant.price ? (
              <>
                {formatPrice(variant.price)}
                <small>onwards</small>
              </>
            ) : from ? (
              <>
                {formatPrice(from)}
                <small>onwards · varies by colour</small>
              </>
            ) : (
              <span className={styles.ask}>Call or WhatsApp for today’s price</span>
            )}
          </p>
          <span className={styles.emi}>EMI available</span>
        </div>

        <p className={styles.description}>{p.description}</p>

        <div className={styles.colours}>
          <p className={styles.colourLabel}>
            Colour <span>{variant.name}</span>
          </p>
          {multi && (
            <SwatchPicker
              variants={p.variants}
              value={variantId}
              onChange={setVariantId}
              size={30}
              label={`${p.name} colours`}
            />
          )}
          {variant.note && <p className={styles.colourNote}>{variant.note}</p>}
        </div>

        <h3 className={styles.featuresTitle}>Key features</h3>
        <ul className={styles.features}>
          {p.features.map((feature) => (
            <li key={feature}>
              <span className={styles.check}>
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => onEnquire({ productId: p.id, variantId: variant.id })}
          >
            <Send aria-hidden="true" /> Enquire now
          </button>
          <a className="btn btn--whatsapp" href={whatsappHref(whatsappMessage)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Ask on WhatsApp
          </a>
        </div>

        <ul className={styles.assurances}>
          {assurances.map(({ icon: Icon, label }) => (
            <li key={label}>
              <Icon size={16} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
