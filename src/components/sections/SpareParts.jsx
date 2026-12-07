import { ArrowUpRight, Camera } from 'lucide-react';
import { featuredParts, spareParts } from '../../data/content.js';
import { whatsappHref } from '../../data/site.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import styles from './SpareParts.module.css';

export default function SpareParts() {
  return (
    <section id="spare-parts" className="section section--rule" aria-labelledby="parts-title">
      <div className="container">
        <SectionHeader
          id="parts-title"
          eyebrow="Spare parts & filters"
          title={
            <>
              Genuine filters and <span className="accent">spare parts</span>
            </>
          }
          lead="Original cartridges, membranes and tanks for all major brands. Doorstep delivery available."
        />

        <ul className={styles.featured}>
          {featuredParts.map((part, i) => (
            <Reveal as="li" key={part.name} delay={i * 90}>
              <article className={styles.photoCard}>
                <div className={styles.photo}>
                  <img src={part.image} alt={`${part.brand} ${part.name}`} loading="lazy" decoding="async" />
                </div>
                <div className={styles.photoBody}>
                  <p className={styles.brand}>{part.brand}</p>
                  <h3 className={styles.photoTitle}>{part.name}</h3>
                  <p className={styles.detail}>{part.detail}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <ul className={styles.list}>
          {spareParts.map(({ name, brand, detail, icon: Icon, tone }, i) => (
            <Reveal as="li" key={name} delay={(i % 4) * 60} className={styles.item}>
              <span className={styles.thumb} data-tone={tone}>
                <Icon aria-hidden="true" />
              </span>
              <div>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.meta}>
                  <span className={styles.metaBrand}>{brand}</span> · {detail}
                </p>
              </div>
            </Reveal>
          ))}

          <Reveal as="li" delay={180} className={styles.item}>
            <a
              className={styles.askLink}
              href={whatsappHref('Hi R.K Aqua Solutions! I need a replacement filter. I will send a photo of my old cartridge.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.thumb} data-tone="whatsapp">
                <Camera aria-hidden="true" />
              </span>
              <span>
                <span className={styles.name}>Another brand?</span>
                <span className={styles.meta}>
                  Send a photo on WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </span>
            </a>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
