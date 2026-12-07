/** Join class names, skipping falsy values. */
export const cx = (...classes) => classes.filter(Boolean).join(' ');

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** 12999 -> "₹12,999" */
export const formatPrice = (amount) => inr.format(amount);

/** Smoothly scroll to a section by id, honouring the user's reduced-motion setting. */
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
