import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, CircleCheck, Clock, Phone } from 'lucide-react';
import storefront from '../../assets/images/store/storefront.webp';
import { enquiryTopics } from '../../data/content.js';
import { productById, products, productTitle, variantOf } from '../../data/products.js';
import { branches, mapsHref, site, telHref, whatsappHref } from '../../data/site.js';
import { cx } from '../../lib/utils.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';
import styles from './Contact.module.css';

const emptyForm = { name: '', phone: '', area: '', topic: 'buy', product: '', message: '' };

/** The product field stores "productId:variantId". */
const productValue = (productId, variantId) => {
  const product = productById(productId);
  return product ? `${product.id}:${variantOf(product, variantId).id}` : '';
};

function describeProduct(value) {
  const [productId, variantId] = value.split(':');
  const product = productById(productId);
  if (!product) return null;
  const variant = variantOf(product, variantId);
  return product.variants.length > 1 ? `${productTitle(product)} (${variant.name})` : productTitle(product);
}

/** Accepts 10-digit Indian mobiles, with or without +91 / 0 prefix and spaces. */
function normalisePhone(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!normalisePhone(values.phone)) errors.phone = 'Please enter a valid 10-digit mobile number.';
  return errors;
}

function buildMessage(values) {
  const topic = enquiryTopics.find((t) => t.id === values.topic)?.label;
  const product = values.topic === 'buy' && values.product ? describeProduct(values.product) : null;
  const lines = [
    `Hi ${site.name}! I'd like to make an enquiry.`,
    '',
    `Name: ${values.name.trim()}`,
    `Mobile: ${normalisePhone(values.phone)}`,
    values.area.trim() && `Area: ${values.area.trim()}`,
    topic && `Interested in: ${topic}`,
    product && `Purifier: ${product}`,
    values.message.trim() && `Message: ${values.message.trim()}`,
  ];
  return lines.filter((line) => line !== false && line !== undefined && line !== null).join('\n');
}

export default function Contact({ enquiry }) {
  const uid = useId();
  const fieldId = (name) => `${uid}-${name}`;
  const nameRef = useRef(null);
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sentUrl, setSentUrl] = useState(null);

  // Pre-fill the form when a visitor clicks "Enquire" on a product or a service link.
  useEffect(() => {
    if (!enquiry) return undefined;
    setValues((v) => ({
      ...v,
      topic: enquiry.topic ?? (enquiry.productId ? 'buy' : v.topic),
      product: enquiry.productId ? productValue(enquiry.productId, enquiry.variantId) : v.product,
    }));
    setSentUrl(null);
    // Focus the first field for keyboard/mouse users (not on touch screens, where it would pop up the keyboard).
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const timer = setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    return () => clearTimeout(timer);
  }, [enquiry]);

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((errs) => ({ ...errs, [name]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(fieldId(Object.keys(found)[0]))?.focus();
      return;
    }
    const url = whatsappHref(buildMessage(values));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSentUrl(url);
  };

  const fieldProps = (name) => ({
    id: fieldId(name),
    name,
    value: values[name],
    onChange: update,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? fieldId(`${name}-error`) : undefined,
  });

  const errorFor = (name) =>
    errors[name] && (
      <p id={fieldId(`${name}-error`)} className={styles.error}>
        {errors[name]}
      </p>
    );

  return (
    <section id="contact" className="section section--rule" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader
          id="contact-title"
          eyebrow="Visit or contact us"
          title={
            <>
              Two shops, one call away. <span className="accent">Come say hello.</span>
            </>
          }
          lead={`Walk in to see purifiers working, call us any day, or book a free home demo. We provide doorstep service within ${site.serviceRadiusKm} km of both branches.`}
        />

        <div className={styles.layout}>
          <Reveal className={styles.info}>
            <figure className={styles.store}>
              <img
                src={storefront}
                alt="The R.K Aqua Solutions shop front, painted with the shop name, phone number and the products it sells"
                width="1280"
                height="963"
                loading="lazy"
                decoding="async"
              />
            </figure>

            <ul className={styles.branches}>
              {branches.map((b) => (
                <li key={b.id} className={styles.branch}>
                  <p className={styles.branchLabel}>{b.label}</p>
                  <h3 className={styles.branchName}>{b.name}</h3>
                  <address className={styles.address}>
                    {b.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                  <a className={styles.directions} href={mapsHref(b)} target="_blank" rel="noopener noreferrer">
                    Get directions <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <ul className={styles.quick}>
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
                <WhatsAppIcon size={18} />
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <Clock aria-hidden="true" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <h3 className={styles.formTitle}>Book a free home demo</h3>
              <p className={styles.formIntro}>
                Fill in your details and your enquiry opens in WhatsApp, ready to send to us.
              </p>

              <div className={styles.fields}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor={fieldId('name')}>
                    Your name <span className={styles.required}>*</span>
                  </label>
                  <input
                    ref={nameRef}
                    className={cx(styles.input, errors.name && styles.invalid)}
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Radha Krishna"
                    required
                    {...fieldProps('name')}
                  />
                  {errorFor('name')}
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor={fieldId('phone')}>
                    Mobile number <span className={styles.required}>*</span>
                  </label>
                  <input
                    className={cx(styles.input, errors.phone && styles.invalid)}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    required
                    {...fieldProps('phone')}
                  />
                  {errorFor('phone')}
                </div>

                <div className={cx(styles.field, styles.full)}>
                  <label className={styles.label} htmlFor={fieldId('area')}>
                    Area / locality <span className={styles.optional}>(optional)</span>
                  </label>
                  <input
                    className={styles.input}
                    type="text"
                    autoComplete="address-level3"
                    placeholder="e.g. Kompally, Medchal, JNTU"
                    {...fieldProps('area')}
                  />
                </div>

                <div className={cx(styles.field, values.topic !== 'buy' && styles.full)}>
                  <label className={styles.label} htmlFor={fieldId('topic')}>
                    I’m interested in
                  </label>
                  <select className={cx(styles.input, styles.select)} {...fieldProps('topic')}>
                    {enquiryTopics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                {values.topic === 'buy' && (
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor={fieldId('product')}>
                      Purifier <span className={styles.optional}>(optional)</span>
                    </label>
                    <select className={cx(styles.input, styles.select)} {...fieldProps('product')}>
                      <option value="">Not sure yet, help me choose</option>
                      {products.map((p) =>
                        p.variants.length > 1 ? (
                          <optgroup key={p.id} label={productTitle(p)}>
                            {p.variants.map((v) => (
                              <option key={v.id} value={`${p.id}:${v.id}`}>
                                {p.name}, {v.name}
                              </option>
                            ))}
                          </optgroup>
                        ) : (
                          <option key={p.id} value={`${p.id}:${p.variants[0].id}`}>
                            {productTitle(p)}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                )}

                <div className={cx(styles.field, styles.full)}>
                  <label className={styles.label} htmlFor={fieldId('message')}>
                    Message <span className={styles.optional}>(optional)</span>
                  </label>
                  <textarea
                    className={cx(styles.input, styles.textarea)}
                    rows={4}
                    placeholder="Tell us about your requirement or your current purifier…"
                    {...fieldProps('message')}
                  />
                </div>
              </div>

              <button type="submit" className={cx('btn btn--whatsapp btn--lg btn--block', styles.submit)}>
                <WhatsAppIcon /> Send enquiry on WhatsApp
              </button>

              <div aria-live="polite">
                {sentUrl ? (
                  <div className={styles.success} role="status">
                    <CircleCheck size={20} aria-hidden="true" />
                    <p>
                      <strong>WhatsApp has opened with your enquiry.</strong> Just tap send and we’ll get back to
                      you. Didn’t open?{' '}
                      <a href={sentUrl} target="_blank" rel="noopener noreferrer">
                        Open WhatsApp
                      </a>{' '}
                      or call <a href={telHref()}>{site.phones[0].display}</a>.
                    </p>
                  </div>
                ) : (
                  <p className={styles.fineprint}>
                    Prefer to talk? Call <a href={telHref()}>{site.phones[0].display}</a>.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
