import { cx } from './util.js';

/* Tag: a word or two of category or status. tone neutral | forest | aubergine | citrus | sprout */
export function Tag({ tone = 'neutral', className, children }) {
  return <span className={cx('sn-tag', 'caption', `sn-tag--${tone}`, className)}>{children}</span>;
}
