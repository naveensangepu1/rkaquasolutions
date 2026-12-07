import { Droplets } from 'lucide-react';
import colourRangeImage from '../../assets/images/products/puroaqua-colour-range.webp';
import { productById } from '../../data/products.js';
import Reveal from '../ui/Reveal.jsx';
import styles from './ColourRange.module.css';

const range = productById('puroaqua-plus');

export default function ColourRange({ onSelect }) {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="colours-title">
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.figure}>
          <img
            src={colourRangeImage}
            alt="Puroaqua Plus purifiers in six finishes: matt black with copper, matt grey, pink, green, sky blue and lavender"
            width="960"
            height="960"
            loading="lazy"
            decoding="async"
          />
        </Reveal>

        <Reveal className={styles.copy} delay={120}>
          <p className="eyebrow">Colour range</p>
          <h2 id="colours-title" className="section-title">
            Made to match <span className="accent">your kitchen</span>
          </h2>
          <p className="section-lead">
            Purifiers don’t have to be plain white boxes. Puroaqua Plus comes in soft pastels and bold two-tone
            finishes, all with the same Puroaqua RO+ALK technology inside.
          </p>

          <ul className={styles.chips}>
            {range.variants.map((v) => (
              <li key={v.id}>
                <button type="button" className={styles.chip} onClick={() => onSelect(range, v.id)}>
                  <span className="swatch" style={{ '--swatch': v.swatch, '--swatch-size': '18px' }} aria-hidden="true" />
                  {v.name}
                </button>
              </li>
            ))}
          </ul>

          <p className={styles.tech}>
            <Droplets size={18} aria-hidden="true" />
            Tap a colour to see it up close, or ask us which colours are in stock today.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
