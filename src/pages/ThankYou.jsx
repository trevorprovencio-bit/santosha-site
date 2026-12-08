import { Button, TextLink, NewsletterSignup, Photo } from '../components/index.js';
import { asset } from '../site.js';

export default function ThankYou() {
  return (
    <>
      <section id="thanks" aria-labelledby="thanks-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px 72px' }}>
        <div style={{ flex: '1 1 480px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Order confirmed</p>
          <h1 id="thanks-title" className="display" style={{ margin: '0' }}>Yay plants! Thank you for your order.</h1>
          <p className="lead" style={{ margin: '0', maxWidth: '32em', color: 'var(--ink-muted)' }}>Square has emailed your receipt. If you have a question about your order, send Liz a note and she’ll be happy to help.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px', marginTop: '8px' }}>
            <Button href="/contact/">Contact Liz</Button>
            <TextLink href="/">Back to the home page</TextLink>
          </div>
        </div>
        <div style={{ flex: '1 1 380px', minWidth: '0', maxWidth: '520px' }}>
          <Photo src={asset('img/liz-in-the-kitchen.jpg')} alt="Liz at a marble kitchen counter with a board of fresh vegetables" loading="eager" fetchPriority="high" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
        </div>
      </section>

      <section id="newsletter" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px' }}>
          <div style={{ maxWidth: '880px' }}>
            <NewsletterSignup title="Cook along with Liz" description="Event pre-sales, news and plant-based tips, straight from Liz’s kitchen." />
          </div>
        </div>
      </section>
    </>
  );
}
