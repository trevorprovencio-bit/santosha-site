import { Button, TextLink, Band, EventCard, NewsletterSignup, Photo } from '../components/index.js';
import { ask, asset } from '../site.js';

export default function Events() {
  const workshopTags = [{ label: 'Workshop', tone: 'aubergine' }];
  const dinnerTags = [{ label: 'Dinner', tone: 'aubergine' }];
  const festTags = [{ label: 'Food Fest', tone: 'sprout' }];

  return (
    <>
      <section className="sn-onband" aria-labelledby="hero-title" style={{ background: 'var(--band-forest)', color: 'var(--on-band)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: '72px 24px 0', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '40px 64px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', alignSelf: 'center', display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '24px' }}>
            <p className="eyebrow" style={{ margin: '0' }}>
              <span style={{ borderBottom: '3px solid var(--citrus)', paddingBottom: '4px' }}>Events</span>
            </p>
            <h1 id="hero-title" className="display" style={{ margin: '0' }}>Farm dinners, workshops and <em>Food Fest</em>.</h1>
            <p className="lead" style={{ margin: '0', maxWidth: '32em' }}>Seasonal dinners under the trees, hands-on workshops and the Santosha Food Fest, across North County San Diego.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 24px', marginTop: '8px' }}>
              <Button variant="on-band" size="lg" href="#host">Host a dinner of your own</Button>
              <TextLink tone="on-band" href="#newsletter">Get new dates by email</TextLink>
            </div>
          </div>
          <div style={{ flex: '1 1 460px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginBottom: '-96px' }}>
            <Photo src={asset('img/dinner-at-dusk.jpg')} alt="Guests at a long dinner table under the trees at golden hour" loading="eager" fetchPriority="high" style={{ gridColumn: '1 / -1', display: 'block', width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', objectPosition: '50% 50%' }} />
            <Photo src={asset('img/long-table-dinner.jpg')} alt="A long outdoor dinner table set with wildflowers" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/carrots-and-kale.jpg')} alt="Purple carrots and kale at the farmers market" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <div aria-hidden="true" style={{ height: '96px', background: 'var(--surface-sunk)' }} />

      {/* With no public dates on the calendar, the page leads with private dinners.
          When there are dates, list them in #upcoming and move it above this block. */}
      <div id="host">
        <Band tone="sunk" eyebrow="Private events" title="Host a dinner of your own.">
          <p>Between public events, Liz brings the farm-to-table experience to your group: a market tour, a hands-on class or a private dinner.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px', marginTop: '32px' }}>
            <Button href={ask('farm')}>Plan a private dinner</Button>
            <TextLink href="/catering/#farm-to-table">See how farm-to-table works</TextLink>
          </div>
        </Band>
      </div>

      <section id="upcoming" aria-labelledby="upcoming-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
          <p className="eyebrow" style={{ margin: '0', color: 'var(--aubergine)' }}>Upcoming</p>
          <h2 id="upcoming-title" className="display" style={{ margin: '0' }}>New dates go to subscribers first.</h2>
          <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)', color: 'var(--ink-muted)' }}>There’s nothing on the public calendar right now. New dinners and workshops go to newsletter subscribers first, with pre-sale tickets, so sign up and you’ll hear about the next one before anyone else.</p>
        </div>
        <div id="newsletter" style={{ maxWidth: '880px' }}>
          <NewsletterSignup title="Be first to hear about new dates" description="Event pre-sales, news and plant-based tips, straight from Liz’s kitchen." />
        </div>
      </section>

      <section id="past" aria-labelledby="past-title" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--aubergine)' }}>Past events</p>
            <h2 id="past-title" className="display" style={{ margin: '0' }}>Recent gatherings.</h2>
          </div>
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 48px', padding: '32px 0', borderTop: '1px solid var(--line)' }}>
              <h3 className="heading-1" style={{ flex: '0 0 120px', margin: '0', color: 'var(--ink-muted)' }}>2026</h3>
              <div style={{ flex: '1 1 600px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', gap: '16px' }}>
                <EventCard month="Apr" day="18" weekday="Sat" title="Pickling Workshop" time="4:30–5:30pm" venue="Bodega Market, Oceanside" status="past" tags={workshopTags} />
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 48px', padding: '32px 0', borderTop: '1px solid var(--line)' }}>
              <h3 className="heading-1" style={{ flex: '0 0 120px', margin: '0', color: 'var(--ink-muted)' }}>2025</h3>
              <div style={{ flex: '1 1 600px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', gap: '16px' }}>
                <EventCard month="Sep" day="23" weekday="Tue" title="The Plant-Based Replenisher" time="7–8:30pm" venue="Flow to Heal women’s workshop series" status="past" tags={workshopTags} />
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 48px', padding: '32px 0', borderTop: '1px solid var(--line)' }}>
              <h3 className="heading-1" style={{ flex: '0 0 120px', margin: '0', color: 'var(--ink-muted)' }}>2024</h3>
              <div style={{ flex: '1 1 600px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', gap: '16px' }}>
                <EventCard month="Feb" day="24" weekday="Sat" title="Seasonal Eating for Nourishment" time="12–2pm" venue="Affirmations of Wellness, Oceanside" status="past" tags={workshopTags} />
                <EventCard month="Feb" day="10" weekday="Sat" title="Winter Farm to Table Dinner" time="4–7pm" venue="Cactus Blossom Retreat, Escondido" status="past" tags={dinnerTags} />
                <EventCard month="Jan" day="21" weekday="Sun" title="Pickling Workshop" time="12–1:30pm" venue="Sunshine Market and Refillery" status="past" tags={workshopTags} />
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 48px', padding: '32px 0', borderTop: '1px solid var(--line)' }}>
              <h3 className="heading-1" style={{ flex: '0 0 120px', margin: '0', color: 'var(--ink-muted)' }}>2023</h3>
              <div style={{ flex: '1 1 600px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', gap: '16px' }}>
                <EventCard month="Dec" day="1" weekday="Fri" title="Winter Dinner at The Miller’s Table" time="7–9pm" venue="The Miller’s Table, Oceanside" status="past" tags={dinnerTags} />
                <EventCard month="Oct" day="21" weekday="Sat" title="Autumn Farm to Table Dinner" time="4–7pm" venue="Equinox Farms" status="past" tags={dinnerTags} />
                <EventCard month="Aug" day="27" weekday="Sun" title="Santosha Food Fest 2023" time="1–5pm" venue="Helia Brewing Co." status="past" tags={festTags} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="food-fest" aria-labelledby="fest-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px 48px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Santosha presents</p>
            <h2 id="fest-title" className="display" style={{ margin: '0' }}>Santosha Food Fest</h2>
          </div>
          <p className="body" style={{ flex: '1 1 380px', minWidth: '0', margin: '0', maxWidth: '520px', color: 'var(--ink-muted)' }}>Plant-based bites and tastings by local chefs, sustainable vendors and live music at Helia Brewing Co. A portion of the proceeds went to the nonprofit Sustainability is Sexy.</p>
        </div>
        <div className="sn-card-row" style={{ '--sn-card-min': '260px' }}>
          <figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Photo src={asset('img/food-fest-2023.png')} alt="Food Fest 2023 poster: Sunday 8/27/23 at Helia Brewing Co., 1 to 5pm" sizes="(max-width: 700px) 50vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <figcaption className="caption" style={{ color: 'var(--ink-muted)' }}>2023 · Sunday, August 27</figcaption>
          </figure>
          <figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Photo src={asset('img/food-fest-2022.png')} alt="Food Fest 2022 poster: Sunday 8/28/22 at Helia Brewing Co., 1 to 5pm" sizes="(max-width: 700px) 50vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <figcaption className="caption" style={{ color: 'var(--ink-muted)' }}>2022 · Sunday, August 28</figcaption>
          </figure>
          <figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Photo src={asset('img/food-fest-2021.png')} alt="Food Fest 2021 poster: Saturday 8/28/21 at Helia Brewing Co., 5 to 9pm" sizes="(max-width: 700px) 50vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <figcaption className="caption" style={{ color: 'var(--ink-muted)' }}>2021 · Saturday, August 28</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
