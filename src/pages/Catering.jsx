import { Button, TextLink, Tag, Testimonial, Photo } from '../components/index.js';
import { ask, asset } from '../site.js';

export default function Catering() {
  return (
    <>
      <section className="sn-onband" aria-labelledby="hero-title" style={{ background: 'var(--band-forest)', color: 'var(--on-band)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: '72px 24px 0', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '40px 64px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', alignSelf: 'center', display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '24px' }}>
            <p className="eyebrow" style={{ margin: '0' }}>
              <span style={{ borderBottom: '3px solid var(--citrus)', paddingBottom: '4px' }}>{"Catering & events"}</span>
            </p>
            <h1 id="hero-title" className="display" style={{ margin: '0' }}>Plant-based food for <em>10 to 1,000</em> guests.</h1>
            <p className="lead" style={{ margin: '0', maxWidth: '32em' }}>Plated dinners, buffets and food vending for retreats, festivals and private parties. Every dish is vegan, and every menu is made to fit your event.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 24px', marginTop: '8px' }}>
              <Button variant="on-band" size="lg" href={ask('catering')}>Plan your event</Button>
              <TextLink tone="on-band" href="#farm-to-table">See farm-to-table dinners</TextLink>
            </div>
          </div>
          <div style={{ flex: '1 1 460px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginBottom: '-96px' }}>
            <Photo src={asset('img/tasting-bite.jpg')} alt="Liz offering a plated bite at a pop-up, the Santosha banner behind her" loading="eager" fetchPriority="high" style={{ gridColumn: '1 / -1', display: 'block', width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', objectPosition: '50% 35%' }} />
            <Photo src={asset('img/hummus-bowl.jpg')} alt="Hummus with paprika and herbs, falafel behind" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/pesto-with-almonds.jpg')} alt="Pesto with whole almonds, basil and lemon" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <div aria-hidden="true" style={{ height: '96px', background: 'var(--surface)' }} />

      <section id="catering" aria-labelledby="styles-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px 48px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Service styles</p>
            <h2 id="styles-title" className="display" style={{ margin: '0' }}>Three ways to feed your guests.</h2>
          </div>
          <div style={{ flex: '1 1 380px', minWidth: '0', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px 16px' }}>
            <Tag tone="forest">Vegan</Tag>
            <Tag tone="forest">Allergen-free</Tag>
            <span className="price" style={{ color: 'var(--ink)' }}>10–1,000 guests</span>
            <span className="caption" style={{ color: 'var(--ink-muted)' }}>Inquire for pricing</span>
          </div>
        </div>
        <div className="sn-card-row" style={{ '--sn-card-min': '280px' }}>
          <article style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Photo src={asset('img/greens-on-wood.jpg')} alt="A bowl of fresh greens on a red wood table with flowering branches" sizes="(max-width: 700px) 100vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
            <h3 className="heading-1" style={{ margin: '0' }}>Plated</h3>
            <p className="body" style={{ margin: '0', color: 'var(--ink-muted)' }}>Courses served at the table, for dinners and celebrations.</p>
          </article>
          <article style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Photo src={asset('img/falafel-grain-bowl.jpg')} alt="Falafel over a herbed grain salad with tzatziki and hummus" sizes="(max-width: 700px) 100vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
            <h3 className="heading-1" style={{ margin: '0' }}>Buffet</h3>
            <p className="body" style={{ margin: '0', color: 'var(--ink-muted)' }}>A generous spread your guests serve themselves, for retreats and workshops.</p>
          </article>
          <article style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Photo src={asset('img/tasting-spoons.jpg')} alt="Appetizer spoons topped with tomato and pesto" sizes="(max-width: 700px) 100vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
            <h3 className="heading-1" style={{ margin: '0' }}>Food vending</h3>
            <p className="body" style={{ margin: '0', color: 'var(--ink-muted)' }}>A Santosha food stand at your festival, market or fair.</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="clients-title" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Happy clients</p>
            <h2 id="clients-title" className="display" style={{ margin: '0' }}>Retreats, festivals and a mountaintop.</h2>
          </div>
          <div className="sn-card-row" style={{ '--sn-card-min': '300px' }}>
            <Testimonial name="Devra G." org="Weekend retreat host">Liz Murphy is a master at her craft. She was the primary chef at my weekend retreat and offered the most delicious, nutritious vegan cuisine anyone could ask for. Even the meat eaters were happy! She is extremely responsive, easy to work with and even helped out my other less experienced chef with menu idea and food purchasing.</Testimonial>
            <Testimonial name="Ivette C.">Liz, made a variety of delicious vegetarian food for an event I attended. She especially made a “tuna” salad that I begged to have the recipe. Her cooking was so delicious, that I’m hiring her privately to teach me how to cook!</Testimonial>
            <Testimonial name="Elura M.">Liz made amazing vegan organic food for an event I attended on Palomar Mountain, and it was incredible! We were blessed with her Earth Fairy Vibe and all the love she put in each meal.</Testimonial>
          </div>
        </div>
      </section>

      <section id="farm-to-table" aria-labelledby="farm-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px 72px' }}>
        <div style={{ flex: '1 1 480px', minWidth: '0', maxWidth: '600px' }}>
          <Photo src={asset('img/liz-on-the-farm.jpg')} alt="Liz picking vegetables in the farm rows with a basket" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
        </div>
        <div style={{ flex: '1 1 440px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Farm-to-table experiences</p>
            <h2 id="farm-title" className="display" style={{ margin: '0' }}>From the market to your table.</h2>
            <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)', color: 'var(--ink-muted)' }}>Curate your own experience with Liz, for your group, your family or your visitors from out of town.</p>
          </div>
          <ol style={{ listStyle: 'none', margin: '0', padding: '0', borderTop: '1px solid var(--line)' }}>
            <li style={{ display: 'flex', gap: '20px', padding: '20px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="heading-2" aria-hidden="true" style={{ flex: 'none', width: '44px', height: '44px', borderRadius: 'var(--radius-pill)', background: 'var(--forest-soft)', color: 'var(--forest)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>1</span>
              <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span className="heading-3">Tour the farmers market</span>
                <span className="body" style={{ color: 'var(--ink-muted)' }}>Meet the growers and pick what’s in season.</span>
              </div>
            </li>
            <li style={{ display: 'flex', gap: '20px', padding: '20px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="heading-2" aria-hidden="true" style={{ flex: 'none', width: '44px', height: '44px', borderRadius: 'var(--radius-pill)', background: 'var(--forest-soft)', color: 'var(--forest)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>2</span>
              <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span className="heading-3">Cook together</span>
                <span className="body" style={{ color: 'var(--ink-muted)' }}>An interactive cooking demo with what you found.</span>
              </div>
            </li>
            <li style={{ display: 'flex', gap: '20px', padding: '20px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="heading-2" aria-hidden="true" style={{ flex: 'none', width: '44px', height: '44px', borderRadius: 'var(--radius-pill)', background: 'var(--forest-soft)', color: 'var(--forest)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>3</span>
              <div style={{ minWidth: '0', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span className="heading-3">Sit down to dinner</span>
                <span className="body" style={{ color: 'var(--ink-muted)' }}>A private, plant-based dinner for your group.</span>
              </div>
            </li>
          </ol>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
            <Button href={ask('farm')}>Plan your experience</Button>
            <span className="caption" style={{ color: 'var(--ink-muted)' }}>Inquire for pricing</span>
          </div>
        </div>
      </section>

      <section id="consulting" aria-labelledby="consulting-title" style={{ borderTop: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px 72px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
              <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Restaurant menu consulting</p>
              <h2 id="consulting-title" className="display" style={{ margin: '0' }}>New plant-based dishes for your menu.</h2>
              <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)', color: 'var(--ink-muted)' }}>Looking for plant-based, gluten-free options? Liz helps restaurants, pop-ups and events create healthier, appealing vegan and allergen-free dishes.</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
              <Button variant="secondary" href={ask('consulting', 'discovery')}>Request a discovery session</Button>
              <span className="caption" style={{ color: 'var(--ink-muted)' }}>Inquire for pricing</span>
            </div>
          </div>
          <div style={{ flex: '1 1 380px', minWidth: '0', maxWidth: '480px' }}>
            <Photo src={asset('img/tacos-with-succulent.jpg')} alt="Tacos with red cabbage slaw on a woven mat beside an orange planter" style={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <section id="inquire" className="sn-onband" aria-labelledby="inquire-title" style={{ background: 'var(--band-forest)', color: 'var(--on-band)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '32px 72px' }}>
          <div style={{ flex: '1 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="eyebrow" style={{ margin: '0' }}>Plan your event</p>
            <h2 id="inquire-title" className="display" style={{ margin: '0' }}>Tell Liz about your event.</h2>
            <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)' }}>Share the date, the number of guests and the kind of service you have in mind. Liz will get back to you with ideas and pricing.</p>
          </div>
          <div style={{ flex: '0 1 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
            <Button variant="on-band" size="lg" href={ask('catering')}>Plan your event</Button>
            <TextLink tone="on-band" href="/contact/#faq">Read the FAQ</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
