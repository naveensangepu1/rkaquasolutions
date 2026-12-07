import { highlights } from '../../data/content.js';
import { site } from '../../data/site.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import styles from './WhyUs.module.css';

export default function WhyUs() {
  return (
    <section id="why-us" className="section section--rule" aria-labelledby="why-title">
      <div className={`container ${styles.layout}`}>
        <SectionHeader
          id="why-title"
          className={styles.header}
          eyebrow="Why R.K Aqua"
          title={
            <>
              We don’t just sell purifiers. <span className="accent">We look after them.</span>
            </>
          }
          lead={`From choosing the right model to servicing it year after year, we’re your local water partner in ${site.city}.`}
        />

        <ul className={styles.grid}>
          {highlights.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 80} className={styles.item}>
              <span className={styles.icon}>
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.text}>{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
