import { useLayoutEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import styles from './Lightbox.module.css';

/**
 * Full-screen photo viewer in a native <dialog>.
 * items  [{ id, image, title, caption, width, height }]
 * index  the open photo, or null when closed
 * On phones: swipe left/right for the next/previous photo, swipe down to close.
 */
export default function Lightbox({ items, index, onIndexChange, onClose, label = 'Photo viewer' }) {
  const dialogRef = useRef(null);
  const open = index != null;
  const item = open ? items[index] : null;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const step = (delta) => onIndexChange((index + delta + items.length) % items.length);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const touchStart = useRef(null);
  // Set when a finger has just swiped, so the click that may follow does not count as "tap outside to close"
  const swiped = useRef(false);
  const onTouchStart = (e) => {
    swiped.current = false;
    // One finger only, so pinch-zoom keeps working
    touchStart.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  };
  const onTouchEnd = (e) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || e.touches.length > 0) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    swiped.current = Math.hypot(dx, dy) > 10;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    else if (dy > 90 && dy > Math.abs(dx) * 1.5) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={label}
      onClose={onClose}
      onKeyDown={open ? onKeyDown : undefined}
      onTouchStart={open ? onTouchStart : undefined}
      onTouchEnd={open ? onTouchEnd : undefined}
      onClick={(e) => {
        if (swiped.current) {
          swiped.current = false;
          return;
        }
        if (e.target === dialogRef.current) onClose();
      }}
    >
      {item && (
        <div className={styles.frame}>
          <figure className={styles.figure}>
            <img
              key={item.id}
              src={item.image}
              alt={`${item.title}: ${item.caption}`}
              width={item.width}
              height={item.height}
              className={styles.image}
            />
            <figcaption className={styles.caption}>
              <span>
                <strong>{item.title}</strong> {item.caption}
              </span>
              <span className={styles.count}>
                {index + 1} / {items.length}
              </span>
            </figcaption>
          </figure>

          <button type="button" className={styles.close} onClick={onClose} aria-label="Close viewer">
            <X size={22} aria-hidden="true" />
          </button>
          <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => step(-1)} aria-label="Previous photo">
            <ChevronLeft size={24} aria-hidden="true" />
          </button>
          <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => step(1)} aria-label="Next photo">
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        </div>
      )}
    </dialog>
  );
}
