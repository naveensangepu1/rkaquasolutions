import { ClipboardCheck, House, PhoneCall, Wrench } from 'lucide-react';
import { site, telHref } from '../../data/site.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import styles from './Process.module.css';

const [phoneA, phoneB] = site.phones;

const steps = [
  {
    icon: PhoneCall,
    title: 'Call or WhatsApp',
    text: (
      <>
        Reach us on <a href={telHref(phoneA)}>{phoneA.display}</a> or{' '}
        <a href={telHref(phoneB)}>{phoneB.display}</a>, or on WhatsApp, and tell us what you need.
      </>
    ),
  },
  {
    icon: House,
    title: 'Free home visit',
    text: 'We test your water’s TDS and recommend the best purifier or system for it.',
  },
  {
    icon: ClipboardCheck,
    title: 'Choose & confirm',
    text: 'Pick your model, colour and plan. Easy EMI options are available too.',
  },
  {
    icon: Wrench,
    title: 'Installed same day',
    text: 'Our technician installs it neatly. Enjoy pure water from day one.',
  },
];

export default function Process() {
  return (
    <section id="process" className="section section--rule" aria-labelledby="process-title">
      <div className="container">
        <SectionHeader
          id="process-title"
          align="center"
          eyebrow="How it works"
          title={
            <>
              Pure water in <span className="accent">four easy steps</span>
            </>
          }
          lead="From your first call to the first glass, usually within a day."
        />

        <ol className={styles.steps}>
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 90} className={styles.step}>
              <div className={styles.top}>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.icon}>
                  <Icon size={20} aria-hidden="true" />
                </span>
              </div>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.text}>{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
