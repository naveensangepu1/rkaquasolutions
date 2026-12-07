import { useEffect, useState } from 'react';
import { ArrowRight, Droplets, Wrench } from 'lucide-react';
import { productById } from '../../data/products.js';
import { site } from '../../data/site.js';
import { cx } from '../../lib/utils.js';
import Stars from '../ui/Stars.jsx';
import SwatchPicker from '../ui/SwatchPicker.jsx';
import styles from './Hero.module.css';

// The three Puroaqua Plus renders on a pure white background blend straight into the page.
const showcase = productById('puroaqua-plus');
const heroVariants = showcase.variants.filter((v) => ['sky-blue', 'forest-green', 'lavender'].includes(v.id));

const stats = [
  { value: '1,500+', label: 'Happy families' },
  { value: '8+', label: 'Top brands' },
  { value: site.rating, label: 'Google rating', star: true },
  { value: `${site.serviceRadiusKm} km`, label: 'Service radius' },
];

export default function Hero({ onSelect }) {
  const [active, setActive] = useState(heroVariants[0].id);
  const [userPicked, setUserPicked] = useState(false);
  const current = heroVariants.find((v) => v.id === active);

  // Gently cycle through the colours until the visitor picks one (skipped for reduced motion).
  useEffect(() => {
    if (userPicked || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => {
      setActive((id) => {
        const i = heroVariants.findIndex((v) => v.id === id);
        return heroVariants[(i + 1) % heroVariants.length].id;
      });
    }, 4200);
    return () => clearInterval(timer);
  }, [userPicked]);

  const pick = (id) => {
    setUserPicked(true);
    setActive(id);
  };

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <p className={styles.pill}>
            <span className={styles.pillRating}>
              <Stars size={12} />
              {site.rating} on Google
            </span>
            <span className={styles.pillText}>Serving {site.city} since {site.established}</span>
          </p>

          <h1 id="hero-title" className={styles.title}>
            Pure water, pure life — <span className={styles.accent}>delivered to your home</span>
          </h1>

          <p className={styles.lead}>
            RO + Alkaline purifiers from Purosis, Aqua Innovica and more, with a free home demo, same-day
            installation, AMC plans and genuine spare parts across {site.city}.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className="btn btn--primary btn--lg">
              Book a free home demo <ArrowRight aria-hidden="true" />
            </a>
            <a href="#products" className="btn btn--secondary btn--lg">
              Explore purifiers
            </a>
          </div>

          <dl className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt className={styles.statLabel}>{s.label}</dt>
                <dd className={styles.statValue}>
                  {s.value}
                  {s.star && <span className={styles.star}>★</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.visual}>
          <div className={styles.halo} aria-hidden="true" />
          <div className={styles.stage}>
            {heroVariants.map((v, i) => (
              <img
                key={v.id}
                src={v.image}
                alt={v.id === active ? `Purosis Puroaqua Plus water purifier in ${v.name}` : ''}
                aria-hidden={v.id === active ? undefined : true}
                className={cx(styles.product, v.id === active && styles.productActive)}
                width="960"
                height="960"
                fetchPriority={i === 0 ? 'high' : undefined}
                decoding="async"
              />
            ))}
          </div>

          <div className={cx(styles.chip, styles.chipTop)} aria-hidden="true">
            <span className={styles.chipIcon}>
              <Droplets size={18} />
            </span>
            <span>
              <span className={styles.chipValue}>RO + ALK</span>
              <span className={styles.chipLabel}>Alkaline technology</span>
            </span>
          </div>

          <div className={cx(styles.chip, styles.chipBottom)} aria-hidden="true">
            <span className={cx(styles.chipIcon, styles.chipIconTeal)}>
              <Wrench size={18} />
            </span>
            <span>
              <span className={styles.chipValue}>Same-day</span>
              <span className={styles.chipLabel}>Installation</span>
            </span>
          </div>

          <div className={styles.picker}>
            <div className={styles.pickerText}>
              <p className={styles.pickerName}>Puroaqua Plus</p>
              <p className={styles.pickerColour} aria-live="polite">
                {current.name}
              </p>
            </div>
            <SwatchPicker
              variants={heroVariants}
              value={active}
              onChange={pick}
              size={24}
              wrap={false}
              className={styles.pickerSwatches}
              label="Show Puroaqua Plus in"
            />
            <button type="button" className={styles.pickerLink} onClick={() => onSelect(showcase, active)}>
              View <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
