import { Fragment, useState } from 'react';
import { Button, TextLink, Hero, Band, ServiceCard, Testimonial, NewsletterSignup, Photo } from '../components/index.js';
import { ask, asset, requestClass } from '../site.js';
import { square } from '../square.js';

export default function Home() {
  const [pressPaused, setPressPaused] = useState(false);
  const pressCopies = [{ hidden: false }, { hidden: true }, { hidden: true }, { hidden: true }];
  const pressMarqueeClass = pressPaused ? 'sn-marquee is-paused' : 'sn-marquee';
  const pressToggleLabel = pressPaused ? 'Play' : 'Pause';
  const pressToggleAria = pressPaused ? 'Play the scrolling press list' : 'Pause the scrolling press list';
  const togglePress = () => setPressPaused(!pressPaused);
  const classTags = [{ label: 'In person', tone: 'aubergine' }, { label: 'Virtual', tone: 'aubergine' }];
  const cateringTags = [{ label: 'Vegan', tone: 'forest' }, { label: 'Allergen-free', tone: 'forest' }];
  const farmTags = [{ label: 'Seasonal', tone: 'forest' }];

  return (
    <>
      <Hero layout="overlay" eyebrow="Plant-based chef & educator" title="Plant-based cooking for a happier, healthier you." lead="Santosha is Sanskrit for contentment. Chef Liz Murphy helps you find yours with cooking classes, catering and farm-to-table dinners across North County San Diego." image={asset('img/santosha-hero-loop-poster.jpg')} imageAlt="" video={asset('video/santosha-hero-loop.mp4')} videoPoster={asset('img/santosha-hero-loop-poster.jpg')}>
        <Button variant="on-band" size="lg" href={ask('classes')}>{requestClass}</Button>
        <TextLink tone="on-band" href="#services">See all services</TextLink>
      </Hero>

      <section aria-label="Press" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', background: 'var(--surface-raised)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: '8px 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0 24px' }}>
          <p className="eyebrow" style={{ margin: '0', flex: 'none', color: 'var(--ink-muted)' }}>As featured in</p>
          <div style={{ flex: '1 1 260px', minWidth: '0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className={pressMarqueeClass} style={{ flex: '1 1 auto', minWidth: '0' }}>
              <div className="sn-marquee__track">
                {pressCopies.map((copy, i) => (
                  <Fragment key={i}>
                    <ul className="sn-marquee__list" aria-hidden={copy.hidden}>
                      <li className="label" style={{ color: 'var(--ink-muted)' }}>Edible San Diego</li>
                      <li className="label" style={{ color: 'var(--ink-muted)' }}>The Coast News</li>
                      <li className="label" style={{ color: 'var(--ink-muted)' }}>SD Voyager</li>
                      <li className="label" style={{ color: 'var(--ink-muted)' }}>Wellness in San Diego</li>
                      <li className="label" style={{ color: 'var(--ink-muted)' }}>Why We Are Vegan</li>
                    </ul>
                  </Fragment>
                ))}
              </div>
            </div>
            <button type="button" className="label sn-marquee__toggle" aria-label={pressToggleAria} onClick={togglePress}>{pressToggleLabel}</button>
          </div>
        </div>
      </section>

      <section id="services" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px 48px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Ways to work with Liz</p>
            <h2 className="display" style={{ margin: '0' }}>Eat more plants, together.</h2>
          </div>
          <p className="body" style={{ flex: '1 1 380px', minWidth: '0', margin: '0', maxWidth: '520px', color: 'var(--ink-muted)' }}>From a hands-on class in your own kitchen to a farm-to-table dinner under the trees, every Santosha experience is plant-based, seasonal and made to share.</p>
        </div>
        <div className="sn-card-row">
          <ServiceCard title="Cooking classes" price="$100/guest" note="($125 minimum)" tags={classTags} image={asset('img/hands-on-class.jpg')} imageAlt="A guest chopping vegetables beside Liz during an in-home cooking class" href="/cooking-classes/" ctaLabel="See classes and prices">Chef Liz brings the class to you: ingredients, equipment, three dishes and digital recipes. Virtual classes are $150/class.</ServiceCard>
          <ServiceCard title="Catering & events" note="10–1,000 guests" tags={cateringTags} image={asset('img/falafel-grain-bowl.jpg')} imageAlt="Falafel over a herbed grain salad with tzatziki and hummus" href="/catering/" ctaLabel="See catering">Plated dinners, buffets and food vending for retreats, festivals and private parties.</ServiceCard>
          <ServiceCard title="Farm-to-table" note="Groups, locals & visitors" tags={farmTags} image={asset('img/long-table-dinner.jpg')} imageAlt="A long outdoor dinner table set with wildflowers" href="/catering/#farm-to-table" ctaLabel="See farm-to-table">Tour the farmers market with Liz, cook together, then sit down to a private dinner.</ServiceCard>
          <ServiceCard title="Menu consulting" note="Restaurants & pop-ups" image={asset('img/tacos-on-marble.jpg')} imageAlt="Tacos with red cabbage slaw and lime on a marble counter" href="/catering/#consulting" ctaLabel="See menu consulting">Plant-based and gluten-free dishes developed for your menu, starting with a discovery session.</ServiceCard>
        </div>
      </section>

      <Band tone="forest" eyebrow="Why plant-based?" title="Good for you, good for the planet, and delicious.">
        <p>Eating more plants and fewer animal products is one of the best things you can do for your health and for our planet.</p>
        <p>You don’t have to go vegan to start. Liz meets you where you are and helps you find the food choices that are best for you.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px', marginTop: '32px' }}>
          <Button variant="on-band" href={ask('classes')}>{requestClass}</Button>
          <TextLink tone="on-band" href="/contact/#faq">Read the FAQ</TextLink>
        </div>
      </Band>

      <section id="watch" aria-labelledby="watch-title" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px 48px' }}>
            <div style={{ flex: '1 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Santosha in action</p>
              <h2 id="watch-title" className="display" style={{ margin: '0' }}>Zero waste, made for a crowd.</h2>
            </div>
            <p className="body" style={{ flex: '1 1 380px', minWidth: '0', margin: '0', maxWidth: '520px', color: 'var(--ink-muted)' }}>The Santosha team cooking a zero-waste, plant-based menu at the Save the Food Festival. Liz brings the same care to every class and catered event.</p>
          </div>
          <figure style={{ margin: '0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <video src={asset('video/santosha-save-the-food-festival.mp4')} poster={asset('img/santosha-save-the-food-festival-poster.jpg')} controls playsInline preload="metadata" aria-label="Santosha at the Save the Food Festival, a 42-second video" style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', background: 'var(--ink)' }} />
            <figcaption className="caption" style={{ color: 'var(--ink-muted)' }}>Santosha at the Save the Food Festival · 0:42</figcaption>
          </figure>
        </div>
      </section>

      <section id="about" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px 72px' }}>
        <div style={{ flex: '1 1 400px', minWidth: '0', maxWidth: '520px' }}>
          <Photo src={asset('img/liz-with-herbs.jpg')} alt="Liz smelling fresh herbs at a farmers market stall" style={{ display: 'block', width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }} />
        </div>
        <div style={{ flex: '1 1 460px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Meet your chef</p>
          <h2 className="display" style={{ margin: '0' }}>Eating healthy heals more than your body.</h2>
          <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)' }}>Liz Murphy is a plant-based chef and educator. Years of food allergies and health struggles taught her to use food to heal and nourish, and she has been helping others do the same ever since.</p>
          <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)' }}>After eight years in restaurants and hotels, and travels through Asia and South America, she founded Santosha on a simple idea: eating more plants can change the world.</p>
          <ul style={{ listStyle: 'none', margin: '8px 0 0', padding: '0', display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--line)' }}>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="label">Plant-Based Nutrition Certificate</span>
              <span className="caption" style={{ color: 'var(--ink-muted)' }}>eCornell, 2018</span>
            </li>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="label">{"Nutrition & Healthy Living Certificate"}</span>
              <span className="caption" style={{ color: 'var(--ink-muted)' }}>eCornell, 2019</span>
            </li>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span className="label">Founder, Sustainability is Sexy</span>
              <span className="caption" style={{ color: 'var(--ink-muted)' }}>Zero-waste nonprofit, 2021</span>
            </li>
          </ul>
          <div style={{ paddingTop: '8px' }}>
            <TextLink href="/about/">More about Liz</TextLink>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Happy clients</p>
            <h2 className="display" style={{ margin: '0' }}>Even the meat eaters were happy.</h2>
          </div>
          <div className="sn-card-row" style={{ '--sn-card-min': '280px' }}>
            <Testimonial name="Josh Martyn" featured>I had no idea plant-based food could be so tasty. I highly recommend Liz!</Testimonial>
            <Testimonial name="Devra G." org="Weekend retreat host">Liz Murphy is a master at her craft. She was the primary chef at my weekend retreat and offered the most delicious, nutritious vegan cuisine anyone could ask for.</Testimonial>
            <Testimonial name="Kirsten V." org="Galley Solutions">Santosha Nutrition’s virtual zero waste cooking class was the exact team building activity that I was looking for when I contacted Liz—fun, educational, and accessible to people with all skill levels in the kitchen.</Testimonial>
          </div>
          <div>
            <TextLink href="/about/#testimonials">Read more reviews</TextLink>
          </div>
        </div>
      </section>

      <section id="cookbook" className="sn-onband" aria-labelledby="cookbook-title" style={{ background: 'var(--band-aubergine)', color: 'var(--on-band)', overflow: 'hidden' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(64px, 8vw, 112px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '56px 80px' }}>
          <div style={{ flex: '1 1 560px', minWidth: '0', position: 'relative', paddingBottom: '72px' }}>
            <Photo src={asset('img/kitchen-contentment-cover.jpg')} alt="Kitchen Contentment cookbook on a wood table among peppers, squash and citrus" style={{ display: 'block', width: '86%', marginLeft: 'auto', aspectRatio: '3 / 2', objectFit: 'cover' }} />
            <Photo src={asset('img/kitchen-contentment-spread.jpg')} alt="The book open to Hearts of Palm Ceviche and Green Cactus & Jackfruit Stew" style={{ position: 'absolute', left: '0', bottom: '0', display: 'block', width: '50%', aspectRatio: '3 / 2', objectFit: 'cover', boxShadow: '0 0 0 8px var(--band-aubergine)' }} />
            <p className="label" style={{ position: 'absolute', top: '16px', left: 'calc(14% + 16px)', margin: '0', padding: '8px 16px', borderRadius: 'var(--radius-pill)', background: 'var(--citrus)', color: 'var(--on-citrus)' }}>Over 50 seasonal recipes</p>
          </div>
          <div style={{ flex: '1 1 400px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <p className="eyebrow" style={{ margin: '0' }}>The cookbook</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h2 id="cookbook-title" className="display" style={{ margin: '0' }}>Kitchen Contentment</h2>
              <p className="tagline" style={{ margin: '0' }}>a seasonal guide to cooking with plants</p>
            </div>
            <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)' }}>Chef Liz’s plant-based recipes, tips and techniques for cooking with the seasons and supporting local farmers.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
              <p className="price" style={{ margin: '0' }}>$40.00</p>
              <Button variant="on-band" size="lg" href={square.cookbook}>{square.cookbookLabel}</Button>
              <TextLink tone="on-band" href="/cookbook/#gift">Or give a class as a gift</TextLink>
            </div>
            <p className="caption" style={{ margin: '0' }}>{square.note}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
              <p className="eyebrow" style={{ margin: '0' }}>A peek inside</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                <article style={{ background: 'var(--surface-raised)', color: 'var(--ink)', borderRadius: 'var(--radius-md)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '0' }}>
                  <h3 className="heading-2" style={{ margin: '0', color: 'var(--forest)' }}>{"Green Cactus & Jackfruit Stew"}</h3>
                  <p className="caption" style={{ margin: '0', color: 'var(--ink-muted)' }}>Yield: 6 servings // Prep time: 20 min // Cook time: 20 min</p>
                </article>
                <article style={{ background: 'var(--surface-raised)', color: 'var(--ink)', borderRadius: 'var(--radius-md)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '0' }}>
                  <h3 className="heading-2" style={{ margin: '0', color: 'var(--forest)' }}>Hearts of Palm Ceviche</h3>
                  <p className="caption" style={{ margin: '0', color: 'var(--ink-muted)' }}>Yield: 6 servings // Prep time: 30 min</p>
                </article>
              </div>
            </div>
            <p className="caption" style={{ margin: '0' }}>Printed carbon-neutral, in conjunction with the Forest Stewardship Council.</p>
          </div>
        </div>
      </section>

      <section id="events" style={{ borderTop: '1px solid var(--line)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '48px 72px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p className="eyebrow" style={{ margin: '0', color: 'var(--aubergine)' }}>Events</p>
              <h2 className="display" style={{ margin: '0' }}>Host a dinner of your own.</h2>
              <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)', color: 'var(--ink-muted)' }}>Between public events, Liz brings the farm-to-table experience to your group: a market tour, a hands-on class or a private dinner. Newsletter subscribers hear about new public dates first.</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
              <Button href="/catering/#farm-to-table">Plan a private dinner</Button>
              <TextLink href="#newsletter">Get new event dates by email</TextLink>
            </div>
            <div style={{ borderTop: '1px solid var(--line)', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p className="label" style={{ margin: '0' }}>Recent gatherings</p>
              <ul style={{ listStyle: 'none', margin: '0', padding: '0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <li className="body-sm" style={{ color: 'var(--ink-muted)' }}>Pickling Workshop at Bodega Market, Oceanside · April 2026</li>
                <li className="body-sm" style={{ color: 'var(--ink-muted)' }}>The Plant-Based Replenisher workshop series · September 2025</li>
                <li className="body-sm" style={{ color: 'var(--ink-muted)' }}>Winter Farm to Table Dinner at Cactus Blossom Retreat, Escondido · February 2024</li>
              </ul>
            </div>
          </div>
          <div style={{ flex: '1 1 360px', minWidth: '0', maxWidth: '480px' }}>
            <Photo src={asset('img/dinner-at-dusk.jpg')} alt="Guests at a long dinner table under the trees at golden hour" style={{ display: 'block', width: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <section id="newsletter" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '40px 48px' }}>
          <div style={{ flex: '1 1 480px', minWidth: '0' }}>
            <NewsletterSignup title="Be first to hear about new dates" description="Event pre-sales, news and plant-based tips, straight from Liz’s kitchen." />
          </div>
          <div style={{ flex: '1 1 420px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}>
            <Photo src={asset('img/pasta-with-lemons.jpg')} alt="Pasta with crispy chickpeas, herbs and lemons" sizes="(max-width: 700px) 50vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/arugula-peach-salad.jpg')} alt="Arugula, peach and pomegranate salad in a yellow bowl" sizes="(max-width: 700px) 50vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/carrots-and-kale.jpg')} alt="Purple carrots and kale at the farmers market" sizes="(max-width: 700px) 50vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/pesto-with-almonds.jpg')} alt="Green pesto with almonds, seeds and carrot tops" sizes="(max-width: 700px) 50vw, 400px" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
          </div>
        </div>
      </section>
    </>
  );
}
