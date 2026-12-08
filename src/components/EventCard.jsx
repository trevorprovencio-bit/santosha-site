import { A } from './A.jsx';
import { Tag } from './Tag.jsx';
import { cx } from './util.js';

/* EventCard: a dated event with venue and status. status presale | soldout | past */
export function EventCard({ status, month, day, weekday, title, titleAs: Title = 'h3', href, time, venue, tags, className }) {
  return (
    <article className={cx('sn-card', 'sn-event', status === 'past' && 'sn-event--past', className)}>
      <div className="sn-event__date" aria-hidden="true">
        <span className="eyebrow sn-event__month">{month}</span>
        <span className="heading-1 sn-event__day">{day}</span>
        {weekday ? <span className="caption sn-event__weekday">{weekday}</span> : null}
      </div>
      <div className="sn-event__body">
        <p className="sn-visually-hidden">{[weekday, month, day].filter(Boolean).join(' ')}</p>
        <Title className="heading-2 sn-event__title">
          {href ? <A href={href} className="sn-event__link">{title}</A> : title}
        </Title>
        <p className="body-sm sn-event__meta">{[time, venue].filter(Boolean).join(' · ')}</p>
        {(tags && tags.length) || status ? (
          <div className="sn-card__tags">
            {status === 'presale' ? <Tag tone="citrus">Pre-sale</Tag> : null}
            {status === 'soldout' ? <Tag tone="neutral">Sold out</Tag> : null}
            {status === 'past' ? <Tag tone="neutral">Past event</Tag> : null}
            {(tags || []).map((t) => (typeof t === 'string' ? <Tag key={t} tone="aubergine">{t}</Tag> : <Tag key={t.label} tone={t.tone}>{t.label}</Tag>))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
