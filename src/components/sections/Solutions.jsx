import { ArrowRight } from 'lucide-react';
import { solutions } from '../../data/content.js';
import { cx } from '../../lib/utils.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import styles from './Solutions.module.css';

export default function Solutions({ onEnquire }) {
  const featured = solutions.filter((s) => s.image);
  const rest = solutions.filter((s) => !s.image);

  const enquire = (topic) => () => onEnquire({ topic });

  return (
    <section id="solutions" className="section section--rule" aria-labelledby="solutions-title">
      <div className="container">
        <SectionHeader
          id="solutions-title"
          eyebrow="Beyond purifiers"
          title={
            <>
              Water solutions for homes, <span className="accent">plants and businesses</span>
            </>
          }
          lead="Hard borewell water, a whole building to supply or an RO plant to keep running: we sell, install and service the complete system."
        />

        <ul className={styles.featured}>
          {featured.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 100}>
              <article className={styles.photoCard}>
                <div className={styles.photo}>
                  <img src={s.image} alt={s.alt} loading="lazy" decoding="async" />
                </div>
                <div className={styles.photoBody}>
                  <h3 className={styles.title}>{s.title}</h3>
                  <p className={styles.text}>{s.text}</p>
                  <button type="button" className={cx('link-arrow', styles.cta)} onClick={enquire(s.topic)}>
                    Enquire <ArrowRight aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <ul className={styles.grid}>
          {rest.map(({ id, title, text, icon: Icon, topic }, i) => (
            <Reveal as="li" key={id} delay={i * 80}>
              <article className={styles.card}>
                <span className={styles.icon}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.text}>{text}</p>
                <button type="button" className={cx('link-arrow', styles.cta)} onClick={enquire(topic)}>
                  Enquire <ArrowRight aria-hidden="true" />
                </button>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
