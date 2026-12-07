import { Phone } from 'lucide-react';
import { telHref, whatsappHref } from '../../data/site.js';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';
import styles from './FloatingActions.module.css';

/** Floating WhatsApp button on desktop; a Call / WhatsApp bar fixed to the bottom on phones. */
export default function FloatingActions() {
  return (
    <>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.fab}
        aria-label="Chat with us on WhatsApp"
      >
        <WhatsAppIcon size={28} />
        <span className={styles.fabLabel}>Chat on WhatsApp</span>
      </a>

      <div className={styles.bar}>
        <a href={telHref()} className="btn btn--secondary">
          <Phone aria-hidden="true" /> Call now
        </a>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
          <WhatsAppIcon /> WhatsApp
        </a>
      </div>
    </>
  );
}
