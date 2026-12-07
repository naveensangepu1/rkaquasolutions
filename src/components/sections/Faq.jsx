import { ChevronDown, Phone } from 'lucide-react';
import { faqs } from '../../data/content.js';
import { primaryPhone, site, telHref, whatsappHref } from '../../data/site.js';
import Reveal from '../ui/Reveal.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';
import styles from './Faq.module.css';

export default function Faq() {
  return (
    <section id="faq" className="section section--rule" aria-labelledby="faq-title">
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.intro}>
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-title" className="section-title">
            Questions, <span className="accent">answered</span>
          </h2>
          <p className="section-lead">
            Everything you need to know about demos, installation, servicing and spare parts.
          </p>

          <div className={styles.help}>
            <h3 className={styles.helpTitle}>Still have a question?</h3>
            <p className={styles.helpText}>
              Call or message us. We’re open {site.hoursShort}.
            </p>
            <div className={styles.helpActions}>
              <a href={telHref()} className="btn btn--secondary btn--sm">
                <Phone aria-hidden="true" /> {primaryPhone.display}
              </a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--sm">
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal className={styles.list} delay={100}>
          {faqs.map((item, i) => (
            <details key={item.q} name="faq" className={styles.item} open={i === 0}>
              <summary className={styles.question}>
                {item.q}
                <span className={styles.chevron} aria-hidden="true">
                  <ChevronDown size={18} />
                </span>
              </summary>
              <p className={styles.answer}>{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
