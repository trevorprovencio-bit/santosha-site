import { cx } from './util.js';

/* FaqItem: one question that opens to its answer. */
export function FaqItem({ question, defaultOpen, className, children }) {
  return (
    <details className={cx('sn-faq', className)} open={defaultOpen || undefined}>
      <summary className="sn-faq__q">
        <span className="heading-3">{question}</span>
        <span className="sn-faq__icon" aria-hidden="true" />
      </summary>
      <div className="body sn-faq__a">{children}</div>
    </details>
  );
}
