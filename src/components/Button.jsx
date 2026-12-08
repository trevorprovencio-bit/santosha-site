import { A } from './A.jsx';
import { cx } from './util.js';

/* Button: pill-shaped action. variant primary | secondary | citrus | on-band */
export function Button({ variant = 'primary', size, className, children, href, ...rest }) {
  const cls = cx('sn-btn', 'label', `sn-btn--${variant}`, size === 'lg' && 'sn-btn--lg', className);
  if (href) return <A className={cls} href={href} {...rest}>{children}</A>;
  return <button type="button" className={cls} {...rest}>{children}</button>;
}
