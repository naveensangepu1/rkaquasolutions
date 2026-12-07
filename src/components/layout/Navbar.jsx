import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronRight, Menu, Phone, X } from 'lucide-react';
import { primaryPhone, telHref, whatsappHref } from '../../data/site.js';
import { useScrolled, useScrollSpy } from '../../hooks/useScroll.js';
import { cx } from '../../lib/utils.js';
import Logo from '../ui/Logo.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';
import styles from './Navbar.module.css';

const links = [
  { id: 'products', label: 'Purifiers' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'our-work', label: 'Our work' },
  { id: 'spare-parts', label: 'Spare parts' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
];

// Sections without a link are tracked too, so a link only lights up while its own section is on screen.
const spyIds = ['products', 'technology', 'solutions', 'why-us', 'our-work', 'process', 'spare-parts', 'reviews', 'faq', 'contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const active = useScrollSpy(spyIds);
  const headerRef = useRef(null);
  const panelRef = useRef(null);

  // Fit the menu into the space below the header. At the top of the page the header sits lower
  // (under the info bar on tablets and landscape phones), so measure instead of assuming.
  useLayoutEffect(() => {
    if (!open || !headerRef.current || !panelRef.current) return;
    const bottom = Math.max(0, headerRef.current.getBoundingClientRect().bottom);
    panelRef.current.style.setProperty('--menu-top', `${Math.round(bottom)}px`);
  }, [open]);

  // Close the mobile menu on Escape, outside clicks, or when the screen grows to desktop size.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onPointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1180px)');
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className={cx(styles.header, (scrolled || open) && styles.scrolled)}>
      <div className={`container ${styles.inner}`}>
        <Logo />

        <nav className={styles.nav} aria-label="Main">
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={cx(styles.link, active === link.id && styles.active)}
                  aria-current={active === link.id ? 'location' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a href={telHref()} className={styles.phone}>
            <span className={styles.phoneIcon}>
              <Phone size={17} aria-hidden="true" />
            </span>
            <span className={styles.phoneText}>
              <small>Call us</small>
              <strong>{primaryPhone.display}</strong>
            </span>
          </a>
          <a href="#contact" className={cx('btn btn--primary btn--sm', styles.cta)}>
            Book a free demo
          </a>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" ref={panelRef} className={styles.mobilePanel} hidden={!open}>
        <div className="container">
          <ul className={styles.mobileLinks}>
            {links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={close}>
                  {link.label}
                  <ChevronRight size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" onClick={close}>
                Contact
                <ChevronRight size={18} aria-hidden="true" />
              </a>
            </li>
          </ul>
          <div className={styles.mobileActions}>
            <a href={telHref()} className="btn btn--secondary">
              <Phone aria-hidden="true" /> Call now
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
              <WhatsAppIcon /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
