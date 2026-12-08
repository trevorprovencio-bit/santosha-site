import { cx } from './util.js';

/* PullQuote: a large quotation from a person or source. */
export function PullQuote({ cite, source, className, children }) {
  return (
    <figure className={cx('sn-pullquote', className)}>
      <blockquote className="quote sn-pullquote__text">{children}</blockquote>
      <figcaption className="sn-pullquote__cite">
        <span className="label">{`— ${cite}`}</span>
        {source ? <span className="caption sn-pullquote__source">{source}</span> : null}
      </figcaption>
    </figure>
  );
}
