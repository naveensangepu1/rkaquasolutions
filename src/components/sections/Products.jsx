import { ArrowRight, Info } from 'lucide-react';
import { colourCount, products } from '../../data/products.js';
import ProductCard from '../product/ProductCard.jsx';
import { LogoMark } from '../ui/Logo.jsx';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import styles from './Products.module.css';

const demoSteps = [
  { title: 'We test your water', text: 'A TDS reading at your own tap.' },
  { title: 'We suggest the right purifier', text: 'Matched to your water and your family.' },
  { title: 'You decide, no pressure', text: 'The visit is free, with no obligation.' },
];

// Desktop: products in two columns, the help card as a sticky panel in the third, running alongside every row.
// Tablet: the help card fills whatever is left of the last two-column row.
const productRows = Math.ceil(products.length / 2);
const helpSpanMd = 2 - (products.length % 2);

export default function Products({ onSelect, onEnquire }) {
  return (
    <section id="products" className="section" aria-labelledby="products-title">
      <div className="container">
        <div className={styles.head}>
          <SectionHeader
            id="products-title"
            className={styles.header}
            eyebrow="Our purifiers"
            title={
              <>
                Purifiers for every home, <span className="accent">every budget</span>
              </>
            }
            lead="RO, UV, alkaline and copper technologies from brands we trust and service ourselves. Tap a colour to see it, or open a range for details."
          />
          <Reveal as="dl" className={styles.meta} delay={120}>
            <div>
              <dt>Ranges</dt>
              <dd>{products.length}</dd>
            </div>
            <div>
              <dt>Colours</dt>
              <dd>{colourCount}</dd>
            </div>
          </Reveal>
        </div>

        <ul className={styles.grid}>
          {products.map((product, i) => (
            <Reveal as="li" key={product.id} delay={(i % 2) * 90}>
              <ProductCard product={product} onSelect={onSelect} />
            </Reveal>
          ))}

          <Reveal
            as="li"
            delay={180}
            className={styles.helpItem}
            style={{ '--help-rows': productRows, '--help-span-md': helpSpanMd }}
          >
            <div className={styles.helpCard}>
              <LogoMark size={56} className={styles.helpMark} />
              <div className={styles.helpInner}>
                <div>
                  <h3 className={styles.helpTitle}>Not sure which one suits your water?</h3>
                  <p className={styles.helpText}>
                    We’ll visit, test your water’s TDS and recommend the right purifier, free of charge and with no
                    obligation.
                  </p>
                  <button type="button" className="btn btn--primary" onClick={() => onEnquire({ topic: 'tds' })}>
                    Book a free home demo <ArrowRight aria-hidden="true" />
                  </button>
                </div>

                <div className={styles.helpSteps}>
                  <p className={styles.helpStepsTitle}>At your free home demo</p>
                  <ol>
                    {demoSteps.map((step, i) => (
                      <li key={step.title}>
                        <span className={styles.helpStepNo}>{i + 1}</span>
                        <span>
                          <strong>{step.title}</strong>
                          {step.text}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </Reveal>
        </ul>

        <p className={styles.note}>
          <Info size={16} aria-hidden="true" />
          Prices are starting prices. Call or WhatsApp us for today’s offers and EMI options.
        </p>
      </div>
    </section>
  );
}
