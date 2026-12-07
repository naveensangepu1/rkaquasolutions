import { useId } from 'react';
import { site } from '../../data/site.js';
import { cx } from '../../lib/utils.js';
import styles from './Logo.module.css';

/** The R.K droplet with its yellow-green swoosh, redrawn from the shop's sign as a crisp vector. */
export function LogoMark({ size = 40, className }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg className={cx(styles.mark, className)} width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-drop`} x1="0.3" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#5cc0ff" />
          <stop offset="0.55" stopColor="#1f7fe6" />
          <stop offset="1" stopColor="#0a4fb8" />
        </linearGradient>
        <linearGradient id={`${uid}-swoosh`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8cc63f" />
          <stop offset="0.55" stopColor="#f7c51e" />
          <stop offset="1" stopColor="#f5b40f" />
        </linearGradient>
      </defs>
      <path d="M29 3C23 13 11 25 11 39a18 18 0 0 0 36 0C47 25 35 13 29 3Z" fill={`url(#${uid}-drop)`} />
      <path
        d="M17.5 38c0-6.5 3.6-12.6 8-18.2"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
      <path d="M5 45c6 20 47 22 56-16c-6 24-40 30-56 16Z" fill={`url(#${uid}-swoosh)`} />
      <path d="M10 50c10 11 36 10 47-12c-9 17-33 20-47 12Z" fill="#3fa34d" />
    </svg>
  );
}

export default function Logo({ subtitle = `${site.city} · Since ${site.established}`, className }) {
  return (
    <a href="#top" className={cx(styles.logo, className)} aria-label={`${site.name}, back to top`}>
      <LogoMark />
      <span className={styles.text}>
        <span className={styles.name}>{site.name}</span>
        <span className={styles.sub}>{subtitle}</span>
      </span>
    </a>
  );
}
