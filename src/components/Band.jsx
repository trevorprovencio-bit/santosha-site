import { cx } from './util.js';

/* Band: a full-width section in a brand color. tone forest | aubergine | sunk */
export function Band({ tone = 'forest', eyebrow, title, titleAs: Title = 'h2', actions, className, children }) {
  const onBand = tone === 'forest' || tone === 'aubergine';
  return (
    <section className={cx('sn-band', `sn-band--${tone}`, onBand && 'sn-onband', className)}>
      <div className="sn-band__inner">
        <div className="sn-band__head">
          {eyebrow ? <p className="eyebrow sn-band__eyebrow">{eyebrow}</p> : null}
          <Title className="display sn-band__title">{title}</Title>
        </div>
        <div className="sn-band__body">
          <div className="body sn-band__copy">{children}</div>
          {actions ? <div className="sn-band__actions">{actions}</div> : null}
        </div>
      </div>
    </section>
  );
}
