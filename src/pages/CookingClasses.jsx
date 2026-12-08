import { Button, TextLink, ServiceCard, Testimonial, Photo } from '../components/index.js';
import { ask, asset, requestClass } from '../site.js';

export default function CookingClasses() {
  const inPersonTags = [{ label: 'In person', tone: 'aubergine' }];
  const virtualTags = [{ label: 'Virtual', tone: 'aubergine' }];

  return (
    <>
      <section className="sn-onband" aria-labelledby="hero-title" style={{ background: 'var(--band-forest)', color: 'var(--on-band)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: '72px 24px 0', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '40px 64px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', alignSelf: 'center', display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '24px' }}>
            <p className="eyebrow" style={{ margin: '0' }}>
              <span style={{ borderBottom: '3px solid var(--citrus)', paddingBottom: '4px' }}>Cooking classes</span>
            </p>
            <h1 id="hero-title" className="display" style={{ margin: '0' }}>Let’s cook <em>together</em>.</h1>
            <p className="lead" style={{ margin: '0', maxWidth: '32em' }}>Chef Liz brings the class to you, in your kitchen or on camera. You’ll learn new plant-based foods and flavors to use in your own life.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 24px', marginTop: '8px' }}>
              <Button variant="on-band" size="lg" href={ask('classes')}>{requestClass}</Button>
              <TextLink tone="on-band" href="#gift">Give a class as a gift</TextLink>
            </div>
          </div>
          <div style={{ flex: '1 1 460px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginBottom: '-96px' }}>
            <Photo src={asset('img/hands-on-class.jpg')} alt="A guest chopping vegetables beside Liz during an in-home cooking class" loading="eager" fetchPriority="high" style={{ gridColumn: '1 / -1', display: 'block', width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', objectPosition: '50% 25%' }} />
            <Photo src={asset('img/pasta-with-lemons.jpg')} alt="Pasta with crispy chickpeas, herbs and lemons" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/arugula-peach-salad.jpg')} alt="Arugula, peach and pomegranate salad in a yellow bowl" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <div aria-hidden="true" style={{ height: '96px', background: 'var(--surface)' }} />

      <section id="formats" aria-labelledby="formats-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px 48px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Three ways to cook with Liz</p>
            <h2 id="formats-title" className="display" style={{ margin: '0' }}>Pick the class that fits your group.</h2>
          </div>
          <p className="body" style={{ flex: '1 1 380px', minWidth: '0', margin: '0', maxWidth: '520px', color: 'var(--ink-muted)' }}>Every class is plant-based and taught by Chef Liz. In person, she brings the ingredients and equipment; on camera, she sends the recipes and a grocery list.</p>
        </div>
        <div className="sn-card-row" style={{ '--sn-card-min': '300px' }}>
          <ServiceCard title="In-person class" price="$100/guest" note="($125 minimum)" tags={inPersonTags} image={asset('img/class-prep-table.jpg')} imageAlt="Rainbow carrots, greens and wooden spoons on a class prep table" href={ask('classes', 'in-person')} ctaLabel="Request this class">Liz brings the class to your kitchen with everything you need. You’ll cook three dishes together and keep the digital recipes.</ServiceCard>
          <ServiceCard title="Virtual class" price="$150/class" note="Up to 10 friends" tags={virtualTags} image={asset('img/cooking-demo-yellow-kitchen.jpg')} imageAlt="Liz and a co-host cooking on camera in a bright yellow kitchen" href={ask('classes', 'virtual')} ctaLabel="Request this class">Let’s cook together on camera. You choose the cuisine, and Liz sends the recipes and ingredient list ahead of time.</ServiceCard>
          <ServiceCard title="Interactive dinner" price="$110/guest" note="5–15 guests" tags={inPersonTags} image={asset('img/wine-pour.jpg')} imageAlt="Rosé poured beside a plated dish in warm evening light" href={ask('classes', 'dinner')} ctaLabel="Request this dinner">Liz cooks a three-course plant-based dinner for your group. Guests can join in or watch and learn, and wine pairings are available.</ServiceCard>
        </div>
      </section>

      <section id="sample" aria-labelledby="sample-title" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px 72px' }}>
          <div style={{ flex: '1 1 420px', minWidth: '0', maxWidth: '560px' }}>
            <Photo src={asset('img/dessert-on-slate.jpg')} alt="A dessert with crumble falling onto a dark slate plate" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: '1 1 460px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
              <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>A sample class</p>
              <h2 id="sample-title" className="display" style={{ margin: '0' }}>Valentine’s Day, cooked together on camera.</h2>
            </div>
            <ol style={{ listStyle: 'none', margin: '0', padding: '0', borderTop: '1px solid var(--line)' }}>
              <li style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 24px', padding: '16px 0', borderBottom: '1px solid var(--line)' }}>
                <span className="eyebrow" style={{ width: '96px', color: 'var(--aubergine)' }}>Soup</span>
                <span className="heading-2" style={{ flex: '1 1 260px', minWidth: '0' }}>{"Smoky Squash & Pear Bisque"}</span>
              </li>
              <li style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 24px', padding: '16px 0', borderBottom: '1px solid var(--line)' }}>
                <span className="eyebrow" style={{ width: '96px', color: 'var(--aubergine)' }}>Main</span>
                <span className="heading-2" style={{ flex: '1 1 260px', minWidth: '0' }}>Mushroom Bourguignon with Herb Mash</span>
              </li>
              <li style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '4px 24px', padding: '16px 0', borderBottom: '1px solid var(--line)' }}>
                <span className="eyebrow" style={{ width: '96px', color: 'var(--aubergine)' }}>Dessert</span>
                <span className="heading-2" style={{ flex: '1 1 260px', minWidth: '0' }}>Mini Raspberry Cheesecakes</span>
              </li>
            </ol>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p className="label" style={{ margin: '0' }}>Every guest got</p>
              <p className="body" style={{ margin: '0', color: 'var(--ink-muted)' }}>A grocery list, a digital recipe packet and two hours of live, interactive cooking.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="reviews-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
          <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>From the class</p>
          <h2 id="reviews-title" className="display" style={{ margin: '0' }}>Fun for every skill level.</h2>
        </div>
        <div className="sn-card-row" style={{ '--sn-card-min': '340px' }}>
          <Testimonial name="Cassie C." org="Mediterranean lunch for 7">Liz was wonderful to work with for the Mediterranean lunch we did for 7 people. She is very clean, thorough, and explains cooking methods, nutrition, and where you can buy certain foods. It was a fun time, healthy, and educational lunch!</Testimonial>
          <Testimonial name="Kirsten V." org="Galley Solutions">Santosha Nutrition’s virtual zero waste cooking class was the exact team building activity that I was looking for when I contacted Liz—fun, educational, and accessible to people with all skill levels in the kitchen.</Testimonial>
        </div>
      </section>

      <section id="gift" className="sn-onband" aria-labelledby="gift-title" style={{ background: 'var(--band-aubergine)', color: 'var(--on-band)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px 72px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="eyebrow" style={{ margin: '0' }}>Gift certificates</p>
            <h2 id="gift-title" className="display" style={{ margin: '0' }}>Give someone a class.</h2>
            <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)' }}>A plant-based cooking class with Chef Liz, for one guest or for two.</p>
          </div>
          <div style={{ flex: '1 1 380px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <ul style={{ listStyle: 'none', margin: '0', padding: '0', borderTop: '1px solid rgba(255,255,255,.35)' }}>
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,.35)' }}>
                <span className="label">Gift certificate for 1</span>
                <span className="price">$125.00</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,.35)' }}>
                <span className="label">Gift certificate for 2</span>
                <span className="price">$200.00</span>
              </li>
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
              <Button variant="on-band" href="/cookbook/#gift">See gift certificates</Button>
              <TextLink tone="on-band" href="/cookbook/">Or give the cookbook</TextLink>
            </div>
          </div>
        </div>
      </section>

      <section id="book" aria-labelledby="book-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px 72px' }}>
        <div style={{ flex: '1 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Request a class</p>
            <h2 id="book-title" className="display" style={{ margin: '0' }}>Ready to cook?</h2>
            <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)', color: 'var(--ink-muted)' }}>Tell Liz which class you’d like, how many guests are coming and a few dates that work. She’ll be in touch to plan the menu with you.</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
            <Button href={ask('classes')}>{requestClass}</Button>
            <TextLink href="/contact/#faq">Read the FAQ</TextLink>
          </div>
        </div>
        <div style={{ flex: '1 1 380px', minWidth: '0', maxWidth: '480px' }}>
          <Photo src={asset('img/liz-in-the-kitchen.jpg')} alt="Liz at a marble kitchen counter with a board of fresh vegetables" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
        </div>
      </section>
    </>
  );
}
