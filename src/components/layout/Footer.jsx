import { ArrowUp, Clock, Phone } from 'lucide-react';
import { products, productTitle } from '../../data/products.js';
import { branches, mapsHref, site, telHref, whatsappHref } from '../../data/site.js';
import Logo from '../ui/Logo.jsx';
import Stars from '../ui/Stars.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';
import styles from './Footer.module.css';

const services = [
  { label: 'Free water TDS test', topic: 'tds' },
  { label: 'AMC plans', topic: 'amc' },
  { label: 'Repair & service', topic: 'repair' },
  { label: 'Water softeners', topic: 'softener' },
  { label: 'Commercial RO plants', topic: 'plant' },
  { label: 'RO & boiler chemicals', topic: 'chemicals' },
];

export default function Footer({ onProductSelect, onEnquire }) {
  const year = new Date().getFullYear();

  const handle = (fn) => (e) => {
    e.preventDefault();
    fn();
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>
            Ready for pure water? <span>Let’s test yours, free.</span>
          </h2>
          <div className={styles.ctaActions}>
            <a href="#contact" className="btn btn--primary btn--lg">
              Book a free home demo
            </a>
            <a href={telHref()} className="btn btn--secondary btn--lg">
              <Phone aria-hidden="true" /> {site.phones[0].display}
            </a>
          </div>
        </div>

        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Logo />
            <p className={styles.tagline}>
              Water purifiers, softeners and RO plants for {site.city}: sales, installation, service, spares and
              AMC under one roof.
            </p>
            <div className={styles.rating}>
              <Stars size={13} />
              <span>
                <strong>{site.rating}</strong> on Google
              </span>
            </div>
          </div>

          <div>
            <h2 className={styles.colTitle}>Purifiers</h2>
            <ul className={styles.links}>
              {products.map((p) => (
                <li key={p.id}>
                  <a href="#products" onClick={handle(() => onProductSelect(p))}>
                    {productTitle(p)}
                  </a>
                </li>
              ))}
              <li>
                <a href="#spare-parts">Filters & spare parts</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.colTitle}>Services</h2>
            <ul className={styles.links}>
              <li>
                <a href="#process">Same-day installation</a>
              </li>
              {services.map((s) => (
                <li key={s.topic}>
                  <a href="#contact" onClick={handle(() => onEnquire({ topic: s.topic }))}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.visitCol}>
            <h2 className={styles.colTitle}>Visit us</h2>
            <ul className={styles.branchList}>
              {branches.map((b) => (
                <li key={b.id}>
                  <a href={mapsHref(b)} target="_blank" rel="noopener noreferrer">
                    <strong>{b.name}</strong>
                    <span>{b.street}</span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className={styles.contactList}>
              <li>
                <Phone aria-hidden="true" />
                <span>
                  {site.phones.map((p, i) => (
                    <span key={p.e164}>
                      {i > 0 && ' / '}
                      <a href={telHref(p)}>{p.display}</a>
                    </span>
                  ))}
                </span>
              </li>
              <li>
                <WhatsAppIcon size={16} />
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <Clock aria-hidden="true" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {site.name}, {site.city} · GSTIN {site.gstin}
          </p>
          <a href="#top" className={styles.backTop}>
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
