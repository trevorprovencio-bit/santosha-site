import { A } from './A.jsx';
import { cx } from './util.js';

/* SiteFooter: the forest band that closes every page. */
export function SiteFooter({ columns = [], markSrc, tagline = 'Find your santosha…', location, legal, className }) {
  return (
    <footer className={cx('sn-footer', 'sn-onband', className)}>
      <div className="sn-footer__inner">
        <div className="sn-footer__brand">
          {markSrc ? <img src={markSrc} alt="" className="sn-footer__mark" /> : null}
          <p className="tagline sn-footer__tag">{tagline}</p>
          {location ? <p className="body-sm sn-footer__loc">{location}</p> : null}
        </div>
        {columns.map((c) => (
          <nav key={c.title} className="sn-footer__col" aria-label={c.title}>
            <h3 className="heading-3 sn-footer__title">{c.title}</h3>
            <ul className="sn-footer__list">
              {c.links.map((l) => (
                <li key={l.label}><A className="body-sm sn-footer__link" href={l.href || '#'}>{l.label}</A></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      {legal ? <div className="sn-footer__legal"><p className="caption">{legal}</p></div> : null}
    </footer>
  );
}
