import { Button, TextLink, ServiceCard, NewsletterSignup, Photo } from '../components/index.js';
import { ask, asset } from '../site.js';
import { square } from '../square.js';

export default function Cookbook() {
  return (
    <>
      <section id="cookbook" aria-labelledby="book-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '48px 72px' }}>
        <div style={{ flex: '1 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Photo src={asset('img/kitchen-contentment-cover.jpg')} alt="Kitchen Contentment cookbook on a wood table among peppers, squash and citrus" loading="eager" fetchPriority="high" style={{ display: 'block', width: '100%', aspectRatio: '3 / 2', objectFit: 'cover' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
            <Photo src={asset('img/arugula-peach-salad.jpg')} alt="Arugula, peach and pomegranate salad in a yellow bowl" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/carrots-and-kale.jpg')} alt="Purple carrots and kale at the farmers market" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/pasta-with-lemons.jpg')} alt="Pasta with crispy chickpeas, herbs and lemons" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
          </div>
        </div>
        <div style={{ flex: '1 1 400px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>The cookbook</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h1 id="book-title" className="display" style={{ margin: '0' }}>Kitchen Contentment</h1>
            <p className="tagline" style={{ margin: '0', color: 'var(--ink-muted)' }}>a seasonal guide to cooking with plants</p>
          </div>
          <p className="price" style={{ margin: '0', fontSize: '28px', lineHeight: '32px' }}>$40.00</p>
          <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)' }}>Over 50 plant-based, seasonal recipes, tips and techniques from Chef Liz. She wrote it to support local farmers and to help you cook with what’s in season, for a healthy body and a healthy food system.</p>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
            <Button size="lg" href={square.cookbook}>{square.cookbookLabel}</Button>
            <p className="caption" style={{ margin: '0', color: 'var(--ink-muted)' }}>{square.note}</p>
            <TextLink href={ask('cookbook')}>Ordering several copies? Ask Liz</TextLink>
          </div>
          <ul style={{ listStyle: 'none', margin: '8px 0 0', padding: '0', borderTop: '1px solid var(--line)' }}>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="label">Recipes</span>
              <span className="body-sm" style={{ color: 'var(--ink-muted)' }}>Over 50, plant-based and seasonal</span>
            </li>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="label">Author</span>
              <span className="body-sm" style={{ color: 'var(--ink-muted)' }}>Chef Liz Murphy</span>
            </li>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="label">Printing</span>
              <span className="body-sm" style={{ color: 'var(--ink-muted)' }}>Carbon-neutral, with the Forest Stewardship Council</span>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="inside-title" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px 72px' }}>
          <div style={{ flex: '1 1 560px', minWidth: '0' }}>
            <Photo src={asset('img/kitchen-contentment-spread.jpg')} alt="The book open to Hearts of Palm Ceviche and Green Cactus & Jackfruit Stew" style={{ display: 'block', width: '100%', aspectRatio: '3 / 2', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: '1 1 400px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
              <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>A peek inside</p>
              <h2 id="inside-title" className="display" style={{ margin: '0' }}>Recipes written the way Liz cooks.</h2>
              <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)', color: 'var(--ink-muted)' }}>Every recipe lists its yield and timing up front, with ingredient amounts first and the preparation in italics.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <article style={{ background: 'var(--surface-raised)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '0' }}>
                <h3 className="heading-2" style={{ margin: '0', color: 'var(--forest)' }}>{"Green Cactus & Jackfruit Stew"}</h3>
                <p className="caption" style={{ margin: '0', color: 'var(--ink-muted)' }}>Yield: 6 servings // Prep time: 20 min // Cook time: 20 min</p>
              </article>
              <article style={{ background: 'var(--surface-raised)', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '0' }}>
                <h3 className="heading-2" style={{ margin: '0', color: 'var(--forest)' }}>Hearts of Palm Ceviche</h3>
                <p className="caption" style={{ margin: '0', color: 'var(--ink-muted)' }}>Yield: 6 servings // Prep time: 30 min</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="gift" aria-labelledby="gift-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '40px 48px' }}>
        <div style={{ flex: '1 1 320px', minWidth: '0', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Gift certificates</p>
            <h2 id="gift-title" className="display" style={{ margin: '0' }}>Give a cooking class.</h2>
            <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)', color: 'var(--ink-muted)' }}>A plant-based cooking class with Chef Liz, for one guest or two.</p>
          </div>
          <div>
            <TextLink href="/cooking-classes/">See how classes work</TextLink>
          </div>
        </div>
        <div style={{ flex: '2 1 620px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="sn-card-row" style={{ '--sn-card-min': '280px' }}>
            <ServiceCard title="Gift certificate for 1" price="$125.00" note="One guest" image={asset('img/cooking-demo-yellow-kitchen.jpg')} imageAlt="Liz and a co-host cooking in a bright yellow kitchen" href={square.gift1} ctaLabel={square.gift1Label}>A plant-based cooking class with Chef Liz.</ServiceCard>
            <ServiceCard title="Gift certificate for 2" price="$200.00" note="Two guests" image={asset('img/hands-on-class.jpg')} imageAlt="A guest chopping vegetables beside Liz during a cooking class" href={square.gift2} ctaLabel={square.gift2Label}>A plant-based cooking class with Chef Liz, for two.</ServiceCard>
          </div>
          <p className="caption" style={{ margin: '0', color: 'var(--ink-muted)' }}>{square.note}</p>
        </div>
      </section>

      <section id="newsletter" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px 48px' }}>
          <div style={{ flex: '1 1 480px', minWidth: '0' }}>
            <NewsletterSignup title="Get Liz’s newsletter" description="Event pre-sales, news and plant-based tips, straight from Liz’s kitchen." />
          </div>
          <div style={{ flex: '1 1 420px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}>
            <Photo src={asset('img/skillet-slice.jpg')} alt="A slice lifted from a cast-iron skillet frittata with tomatoes and herbs" sizes="(max-width: 700px) 50vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/hummus-bowl.jpg')} alt="Hummus with paprika and herbs, falafel behind" sizes="(max-width: 700px) 50vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
          </div>
        </div>
      </section>
    </>
  );
}
