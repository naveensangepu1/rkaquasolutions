import { cx } from '../../lib/utils.js';
import Reveal from './Reveal.jsx';

export default function SectionHeader({ id, eyebrow, title, lead, align = 'left', className, children }) {
  return (
    <Reveal className={cx('section-head', align === 'center' && 'section-head--center', className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
      {children}
    </Reveal>
  );
}
