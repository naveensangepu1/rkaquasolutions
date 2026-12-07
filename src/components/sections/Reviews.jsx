import { ArrowUpRight, Quote } from 'lucide-react';
import { reviews } from '../../data/content.js';
import { mapsHref, site } from '../../data/site.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import Stars from '../ui/Stars.jsx';
import styles from './Reviews.module.css';

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function Reviews() {
  return (
    <section id="reviews" className="section section--rule" aria-labelledby="reviews-title">
      <div className="container">
        <SectionHeader
          id="reviews-title"
          align="center"
          eyebrow="Customer reviews"
          title={
            <>
              What our customers <span className="accent">say</span>
            </>
          }
        >
          <div className={styles.ratingBar}>
            <span className={styles.score}>{site.rating}</span>
            <Stars size={18} />
            <span className={styles.ratingText}>Google rating</span>
            <span className={styles.divider} aria-hidden="true" />
            <a className={styles.googleLink} href={mapsHref()} target="_blank" rel="noopener noreferrer">
              Read reviews on Google <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </SectionHeader>

        <ul className={styles.grid}>
          {reviews.map((review, i) => (
            <Reveal as="li" key={review.name} delay={i * 90}>
              <figure className={styles.card}>
                <div className={styles.cardTop}>
                  <Stars size={16} />
                  <Quote className={styles.quoteIcon} aria-hidden="true" />
                </div>
                <blockquote className={styles.text}>
                  <p>“{review.text}”</p>
                </blockquote>
                <figcaption className={styles.author}>
                  <span className={styles.avatar} aria-hidden="true">
                    {initials(review.name)}
                  </span>
                  <span>
                    <span className={styles.name}>{review.name}</span>
                    <span className={styles.location}>{review.location}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
