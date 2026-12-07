import { Star } from 'lucide-react';

export default function Stars({ count = 5, size = 16, className, color = 'var(--gold-500)' }) {
  return (
    <span
      className={className}
      role="img"
      aria-label={`Rated ${count} out of 5`}
      style={{ display: 'inline-flex', gap: 2, color }}
    >
      {Array.from({ length: count }, (_, i) => (
        <Star key={i} size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}
