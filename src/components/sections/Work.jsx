import { useState } from 'react';
import { ArrowRight, Expand } from 'lucide-react';
import { installations } from '../../data/content.js';
import { primaryPhone, site, telHref } from '../../data/site.js';
import { cx } from '../../lib/utils.js';
import Lightbox from '../ui/Lightbox.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import styles from './Work.module.css';

export default function Work({ onEnquire }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="our-work" className="section section--rule" aria-labelledby="work-title">
      <div className="container">
        <SectionHeader
          id="work-title"
          eyebrow="Our work"
          title={
            <>
              Recent installations, <span className="accent">photographed on site</span>
            </>
          }
          lead="Real homes and buildings, fitted by the R.K team: neat pipework, a pre-filter where it’s needed, and a unit placed where the family can use it."
        />

        <ul className={styles.grid}>
          {installations.map((item, i) => (
            <Reveal
              as="li"
              key={item.id}
              delay={(i % 4) * 70}
              className={cx(styles.item, item.wide && styles.wide)}
            >
              <button
                type="button"
                className={styles.tile}
                onClick={() => setOpenIndex(i)}
                aria-label={`Open photo: ${item.title}, ${item.caption}`}
              >
                <img
                  src={item.thumb}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
                <span className={styles.category}>{item.category}</span>
                <span className={styles.expand} aria-hidden="true">
                  <Expand size={16} />
                </span>
                <span className={styles.caption} aria-hidden="true">
                  <strong>{item.title}</strong>
                  <span className={styles.captionText}>{item.caption}</span>
                </span>
              </button>
            </Reveal>
          ))}

          <Reveal as="li" delay={140} className={cx(styles.item, styles.wide)}>
            <div className={styles.cta}>
              <p className={styles.ctaEyebrow}>Within {site.serviceRadiusKm} km of our shops</p>
              <h3 className={styles.ctaTitle}>Want a setup like this at home?</h3>
              <p className={styles.ctaText}>
                We’ll visit, test your water and suggest the right purifier or softener, free of charge.
              </p>
              <div className={styles.ctaActions}>
                <button type="button" className={cx('btn', styles.ctaButton)} onClick={() => onEnquire({ topic: 'tds' })}>
                  Book a free home demo <ArrowRight aria-hidden="true" />
                </button>
                <a className={styles.ctaLink} href={telHref(primaryPhone)}>
                  or call {primaryPhone.display}
                </a>
              </div>
            </div>
          </Reveal>
        </ul>
      </div>

      <Lightbox
        items={installations}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
        label="Installation photos"
      />
    </section>
  );
}
