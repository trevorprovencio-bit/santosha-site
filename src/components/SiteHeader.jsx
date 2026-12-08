import { useRef, useState } from 'react';
import { A } from './A.jsx';
import { Button } from './Button.jsx';
import { Photo } from './Photo.jsx';
import { cx, useId } from './util.js';

/* SiteHeader: logo, primary nav and the booking button; collapses to a menu under 1020px. */
export function SiteHeader({ links = [], cta, homeHref = '/', logoSrc, logoAlt = 'Santosha plant-based nutrition', className }) {
  const [isOpen, setOpen] = useState(false);
  const menuId = useId('sn-menu');
  const toggleRef = useRef(null);
  function onKeyDown(e) {
    if (e.key === 'Escape' && isOpen) { setOpen(false); if (toggleRef.current) toggleRef.current.focus(); }
  }
  const navList = (
    <ul className="sn-header__links">
      {links.map((l) => (
        <li key={l.label}>
          <A className="sn-header__link label" href={l.href || '#'} aria-current={l.current ? 'page' : undefined} onClick={() => setOpen(false)}>{l.label}</A>
        </li>
      ))}
    </ul>
  );
  return (
    <header className={cx('sn-header', className)} onKeyDown={onKeyDown}>
      <div className="sn-header__bar">
        <A className="sn-header__brand" href={homeHref}>
          <Photo src={logoSrc} alt={logoAlt} className="sn-header__logo" sizes="(max-width: 1019px) 132px, 192px" loading="eager" />
        </A>
        <nav className="sn-header__nav" aria-label="Main">{navList}</nav>
        <div className="sn-header__actions">
          {cta ? (
            <Button href={cta.href} variant="primary" className={cx('sn-header__cta', cta.shortLabel && 'sn-header__cta--has-short')} aria-label={cta.shortLabel ? cta.label : undefined}>
              <span className="sn-header__cta-full">{cta.label}</span>
              {cta.shortLabel ? <span className="sn-header__cta-short">{cta.shortLabel}</span> : null}
            </Button>
          ) : null}
          <button ref={toggleRef} type="button" className="sn-header__toggle label" aria-expanded={isOpen ? 'true' : 'false'} aria-controls={menuId} onClick={() => setOpen(!isOpen)}>
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      <div id={menuId} className="sn-header__panel" hidden={!isOpen}>
        <nav aria-label="Main">{navList}</nav>
      </div>
    </header>
  );
}
