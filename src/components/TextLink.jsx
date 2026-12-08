import { A } from './A.jsx';
import { cx } from './util.js';

/* TextLink: "See all services »" style link. Adds the guillemet. */
export function TextLink({ className, children, tone, ...rest }) {
  return (
    <A className={cx('sn-textlink', 'label', tone === 'on-band' && 'sn-textlink--on-band', className)} {...rest}>
      <span className="sn-textlink__text">{children}</span>
      <span className="sn-textlink__arrow" aria-hidden="true">»</span>
    </A>
  );
}
