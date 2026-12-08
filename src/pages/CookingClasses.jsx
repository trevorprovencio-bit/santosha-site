import { Button, TextLink, ServiceCard, Testimonial, FaqItem, Photo } from '../components/index.js';
import { ask, asset, requestClass } from '../site.js';
import { square } from '../square.js';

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
            <Photo src={asset('img/wine-pour.jpg')} alt="Rosé poured beside a plated dish in warm evening light" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/dessert-on-slate.jpg')} alt="A dessert with crumble falling onto a dark slate plate" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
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
          <ServiceCard title="Interactive dinner" price="$110/guest" note="5–15 guests" tags={inPersonTags} image={asset('img/pasta-with-lemons.jpg')} imageAlt="Pasta with crispy chickpeas, herbs and lemons" href={ask('classes', 'dinner')} ctaLabel="Request this dinner">Liz cooks a three-course plant-based dinner for your group. Guests can join in or watch and learn, and wine pairings are available.</ServiceCard>
        </div>
        <div aria-labelledby="steps-title" role="group" style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
          <h3 id="steps-title" className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>After you request a date</h3>
          <ol className="sn-steps">
            <li>
              <span className="sn-step-num" aria-hidden="true">1</span>
              <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span className="heading-3">Send your request</span>
                <span className="body" style={{ color: 'var(--ink-muted)' }}>Tell Liz which class you’d like, how many guests are coming and a few dates that work.</span>
              </div>
            </li>
            <li>
              <span className="sn-step-num" aria-hidden="true">2</span>
              <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span className="heading-3">Plan the menu with Liz</span>
                <span className="body" style={{ color: 'var(--ink-muted)' }}>She’ll be in touch to settle the date and plan the menu with you.</span>
              </div>
            </li>
            <li>
              <span className="sn-step-num" aria-hidden="true">3</span>
              <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span className="heading-3">Cook together</span>
                <span className="body" style={{ color: 'var(--ink-muted)' }}>In person, Liz brings the ingredients and equipment. On camera, she sends the recipes and a grocery list ahead.</span>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section id="sample" aria-labelledby="sample-title" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px' }}>
          <div className="sn-menu">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>A sample class</p>
              <h2 id="sample-title" className="display" style={{ margin: '0' }}>Valentine’s Day, cooked together on camera.</h2>
            </div>
            <span className="sn-menu__rule" aria-hidden="true"></span>
            <ol className="sn-menu__courses">
              <li>
                <span className="eyebrow" style={{ color: 'var(--aubergine)' }}>Soup</span>
                <span className="heading-1">{"Smoky Squash & Pear Bisque"}</span>
              </li>
              <li>
                <span className="eyebrow" style={{ color: 'var(--aubergine)' }}>Main</span>
                <span className="heading-1">Mushroom Bourguignon with Herb Mash</span>
              </li>
              <li>
                <span className="eyebrow" style={{ color: 'var(--aubergine)' }}>Dessert</span>
                <span className="heading-1">Mini Raspberry Cheesecakes</span>
              </li>
            </ol>
            <span className="sn-menu__rule" aria-hidden="true"></span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '440px' }}>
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

      <section id="faq" aria-labelledby="faq-title" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', gap: '32px 72px' }}>
          <div style={{ flex: '1 1 320px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Class questions</p>
            <h2 id="faq-title" className="display" style={{ margin: '0' }}>Good to know before you cook.</h2>
            <TextLink href="/contact/#faq">See more questions</TextLink>
          </div>
          <div style={{ flex: '2 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--line)' }}>
            <FaqItem question="How much does a class cost?" defaultOpen>
              <p>In-person classes are $100/guest ($125 minimum) and include the ingredients, equipment, three dishes and digital recipes. Virtual classes are $150/class for you and up to 10 friends. Interactive dinners are $110/guest for groups of 5–15.</p>
            </FaqItem>
            <FaqItem question="What do I need for an in-person class?">
              <p>Just your kitchen. Liz brings the ingredients and equipment, you cook three dishes together and you keep the digital recipes.</p>
            </FaqItem>
            <FaqItem question="How does a virtual class work?">
              <p>You choose the cuisine, and Liz sends the recipes and ingredient list ahead of time. Then you and up to 10 friends cook together with her on camera.</p>
            </FaqItem>
            <FaqItem question="What is an interactive dinner?">
              <p>Liz cooks a three-course plant-based dinner for a group of 5–15. Guests can join in or watch and learn, and wine pairings are available.</p>
            </FaqItem>
            <FaqItem question="Do I have to be vegan or a confident cook?">
              <p>No. Every class is plant-based, but your diet is your choice, and classes are for every skill level.</p>
            </FaqItem>
            <FaqItem question="Can I give a class as a gift?">
              <p>Yes. Gift certificates are $125.00 for one guest and $200.00 for two, and you can order one just below.</p>
            </FaqItem>
          </div>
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
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,.35)' }}>
                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span className="label">Gift certificate for 1</span>
                  <span className="price">$125.00</span>
                </span>
                <Button variant="on-band" href={square.gift1}>{square.gift1Short}</Button>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,.35)' }}>
                <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span className="label">Gift certificate for 2</span>
                  <span className="price">$200.00</span>
                </span>
                <Button variant="on-band" href={square.gift2}>{square.gift2Short}</Button>
              </li>
            </ul>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p className="caption" style={{ margin: '0' }}>{square.note}</p>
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
            <TextLink href="/contact/#form">Ask Liz a question</TextLink>
          </div>
        </div>
        <div style={{ flex: '1 1 380px', minWidth: '0', maxWidth: '480px' }}>
          <Photo src={asset('img/liz-in-the-kitchen.jpg')} alt="Liz at a marble kitchen counter with a board of fresh vegetables" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
        </div>
      </section>
    </>
  );
}
