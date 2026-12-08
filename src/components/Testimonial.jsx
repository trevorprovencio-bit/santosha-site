import { cx } from './util.js';

/* Testimonial: a client's words with their name. */
export function Testimonial({ name, org, featured, className, children }) {
  return (
    <figure className={cx('sn-testimonial', className)}>
      <blockquote className={cx('sn-testimonial__quote', featured ? 'quote' : 'body')}>{children}</blockquote>
      <figcaption className="sn-testimonial__cite">
        <span className="label">{`— ${name}`}</span>
        {org ? <span className="caption sn-testimonial__org">{org}</span> : null}
      </figcaption>
    </figure>
  );
}
