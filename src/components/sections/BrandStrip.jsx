import { brandsCarried } from '../../data/content.js';
import styles from './BrandStrip.module.css';

export default function BrandStrip() {
  return (
    <section className={styles.strip} aria-label="Brands we sell and service">
      <div className={`container ${styles.inner}`}>
        <p className={styles.label}>Brands we sell & service</p>
        <div className={styles.viewport}>
          <div className={styles.track}>
            {/* The list is rendered twice so the scroll loops seamlessly; the copy is hidden from screen readers. */}
            {[false, true].map((isCopy) => (
              <ul key={String(isCopy)} className={styles.list} aria-hidden={isCopy || undefined}>
                {brandsCarried.map((brand) => (
                  <li key={brand} className={styles.brand}>
                    {brand}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
