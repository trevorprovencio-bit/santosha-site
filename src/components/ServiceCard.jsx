import { Photo } from './Photo.jsx';
import { Tag } from './Tag.jsx';
import { TextLink } from './TextLink.jsx';
import { cx } from './util.js';

/* ServiceCard: one bookable service with its price. */
export function ServiceCard({ image, imageAlt = '', tags, title, titleAs: Title = 'h3', price, note, href, ctaLabel = 'See details', className, children }) {
  return (
    <article className={cx('sn-card', 'sn-service', className)}>
      {image ? <Photo className="sn-card__img" src={image} alt={imageAlt} sizes="(max-width: 640px) 80vw, 400px" /> : null}
      <div className="sn-card__body">
        {tags && tags.length ? (
          <div className="sn-card__tags">
            {tags.map((t) => (typeof t === 'string' ? <Tag key={t}>{t}</Tag> : <Tag key={t.label} tone={t.tone}>{t.label}</Tag>))}
          </div>
        ) : null}
        <Title className="heading-2 sn-card__title">{title}</Title>
        <p className={cx('sn-service__price', !price && 'sn-service__price--inquire')}>
          {price ? <span className="price">{price}</span> : (note ? <span className="price">{note}</span> : null)}
          {price
            ? (note ? <span className="body-sm sn-service__note">{note}</span> : null)
            : <span className="body-sm sn-service__note">Inquire for pricing</span>}
        </p>
        <div className="body-sm sn-card__desc">{children}</div>
        {href ? <div className="sn-card__foot"><TextLink href={href}>{ctaLabel}</TextLink></div> : null}
      </div>
    </article>
  );
}
