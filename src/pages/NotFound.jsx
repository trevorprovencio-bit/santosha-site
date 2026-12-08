import { useEffect } from 'react';
import { Button, TextLink } from '../components/index.js';

/* Shown for any address that isn't one of the site's pages. */
export default function NotFound() {
  useEffect(() => { document.title = 'Page not found | Santosha Nutrition'; }, []);

  return (
    <section aria-labelledby="notfound-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(72px, 10vw, 144px) 24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <h1 id="notfound-title" className="display" style={{ margin: '0', maxWidth: '16em' }}>We can’t find that page.</h1>
      <p className="lead" style={{ margin: '0', maxWidth: '32em', color: 'var(--ink-muted)' }}>The link may be out of date, or the address may have a typo. Everything on the site is a step or two from the home page.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px', marginTop: '8px' }}>
        <Button href="/">Go to the home page</Button>
        <TextLink href="/contact/">Contact Liz</TextLink>
      </div>
    </section>
  );
}
