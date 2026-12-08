import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { SiteFooter, SiteHeader } from './components/index.js';
import { pages } from './pages.js';
import { asset, footerColumns, headerCta, navLinks } from './site.js';

/* The frame around every page: header, the page itself, footer. */
export default function Layout() {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;

  // Keep the tab title and description in step with the page.
  useEffect(() => {
    const page = pages.find((p) => p.path === path);
    if (!page) return;
    document.title = page.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', page.description);
  }, [path]);

  // Go to the #anchor if there is one, otherwise start a new page at the top.
  useEffect(() => {
    if (hash.length > 1) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) requestAnimationFrame(() => el.scrollIntoView());
    } else if (navType !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [path, hash, navType]);

  // After moving to another page, put keyboard and screen-reader focus on its heading,
  // as a full page load would. Not on first load, and not while a field is being used.
  const lastPath = useRef(null);
  useEffect(() => {
    const cameFrom = lastPath.current;
    lastPath.current = path;
    if (cameFrom === null || cameFrom === path) return;
    const heading = document.querySelector('main h1');
    if (!heading) return;
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  }, [path]);

  function skipToMain(e) {
    e.preventDefault();
    const main = document.getElementById('main');
    main.focus({ preventScroll: true });
    main.scrollIntoView();
  }

  const links = navLinks.map((l) => ({ ...l, current: l.href === path }));

  return (
    <div style={{ background: 'var(--surface)', color: 'var(--ink)', fontFamily: 'var(--font-text)', minWidth: 0 }}>
      <a className="sn-skip label" href="#main" onClick={skipToMain}>Skip to main content</a>
      <SiteHeader homeHref="/" logoSrc={asset('img/santosha-lockup.png')} logoAlt="Santosha plant-based nutrition" links={links} cta={headerCta} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter markSrc={asset('img/santosha-mark-white.svg')} tagline="Find your santosha…" location="Home Base — Vista, CA" columns={footerColumns}
        legal="© Santosha Nutrition. Plant-based nutrition education, not medical advice." />
    </div>
  );
}
