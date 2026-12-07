import { FlaskConical } from 'lucide-react';
import insideImage from '../../assets/images/store/inside-purosis.webp';
import { purificationStages } from '../../data/content.js';
import Reveal from '../ui/Reveal.jsx';
import styles from './Inside.module.css';

export default function Inside({ onEnquire }) {
  return (
    <section id="technology" className="section section--rule" aria-labelledby="inside-title">
      <div className={`container ${styles.inner}`}>
        {/* Header, photo, then stages: on phones the photo sits between the heading and the list. */}
        <Reveal className={styles.header}>
          <p className="eyebrow">What’s inside</p>
          <h2 id="inside-title" className="section-title">
            Four stages between your tap and <span className="accent">your glass</span>
          </h2>
          <p className="section-lead">
            This is a Purosis RO+ALK with its cover off, photographed at our shop. Every filter is a genuine,
            labelled cartridge, and we replace them on schedule under AMC.
          </p>
        </Reveal>

        <Reveal className={styles.figure} delay={120}>
          <img
            src={insideImage}
            alt="Inside a Purosis purifier: PPF sediment, GAC carbon and green alkaline cartridges beside the RO membrane housing, with the booster pump below"
            width="591"
            height="880"
            loading="lazy"
            decoding="async"
          />
          <ul className={styles.labels} aria-hidden="true">
            <li style={{ left: '16%', top: '7%' }}>PPF</li>
            <li style={{ left: '37%', top: '7%' }}>GAC</li>
            <li style={{ left: '59%', top: '7%' }}>ALK</li>
            <li style={{ left: '84%', top: '7%' }}>RO</li>
          </ul>
        </Reveal>

        <Reveal className={styles.body}>
          <ol className={styles.stages}>
            {purificationStages.map((s, i) => (
              <li key={s.code} className={styles.stage}>
                <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className={styles.stageTitle}>
                    {s.title} <span className={styles.code}>{s.code}</span>
                  </h3>
                  <p className={styles.stageText}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <button type="button" className={styles.testLink} onClick={() => onEnquire({ topic: 'tds' })}>
            <FlaskConical size={18} aria-hidden="true" />
            Not sure what your water needs? Get a free TDS test
          </button>
        </Reveal>
      </div>
    </section>
  );
}
