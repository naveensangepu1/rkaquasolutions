import { Clock, MapPin, Phone } from 'lucide-react';
import { branchNames, primaryPhone, site, telHref, whatsappHref } from '../../data/site.js';
import Stars from '../ui/Stars.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';
import styles from './TopBar.module.css';

export default function TopBar() {
  return (
    <div className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.group}>
          <a className={styles.item} href="#contact">
            <MapPin aria-hidden="true" />
            {branchNames}, {site.city}
          </a>
          <span className={styles.item}>
            <Clock aria-hidden="true" />
            {site.hours}
          </span>
        </div>
        <div className={styles.group}>
          <span className={styles.item}>
            <Stars size={12} />
            {site.rating} on Google
          </span>
          <a className={styles.item} href={telHref()}>
            <Phone aria-hidden="true" />
            {primaryPhone.display}
          </a>
          <a className={styles.item} href={whatsappHref()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={14} />
            WhatsApp us
          </a>
        </div>
      </div>
    </div>
  );
}
