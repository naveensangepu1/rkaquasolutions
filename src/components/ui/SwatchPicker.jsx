import { cx } from '../../lib/utils.js';

/**
 * A row of colour dots. Hovering previews a colour (when `previewOnHover`), clicking chooses it.
 * The swatch styling lives in global.css (.swatch) so every picker on the site matches.
 * wrap={false} keeps the dots on one line (for short sets in tight rows).
 */
export default function SwatchPicker({
  variants,
  value,
  onChange,
  size = 22,
  label = 'Choose a colour',
  previewOnHover = false,
  wrap = true,
  className,
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cx('swatch-group', !wrap && 'swatch-group--nowrap', className)}
      style={{ '--swatch-size': `${size}px`, '--swatch-gap': `${size >= 26 ? 12 : 10}px` }}
    >
      {variants.map((v) => (
        <button
          key={v.id}
          type="button"
          className="swatch"
          style={{ '--swatch': v.swatch }}
          aria-label={v.name}
          aria-pressed={v.id === value}
          title={v.name}
          onClick={() => onChange(v.id)}
          onPointerEnter={previewOnHover ? (e) => e.pointerType === 'mouse' && onChange(v.id) : undefined}
        />
      ))}
    </div>
  );
}
