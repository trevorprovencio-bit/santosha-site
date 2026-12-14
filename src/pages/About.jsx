import { Button, TextLink, Band, Testimonial, Photo } from '../components/index.js';
import { ask, asset, requestClass } from '../site.js';

/* Press, interviews and podcasts for the media list. */
const media = [
  { kind: 'Article', title: 'Oceanside chef serves up healthier lives', outlet: 'The Coast News', action: 'Read the article', href: 'https://thecoastnews.com/oceanside-chef-serves-up-healthier-lives/' },
  { kind: 'Interview', title: 'Meet Liz Murphy of Santosha Nutrition', outlet: 'SD Voyager', action: 'Read the interview', href: 'http://sdvoyager.com/interview/meet-liz-murphy-santosha-nutrition-oceanside/' },
  { kind: 'Column', title: 'Sustainable Foodist', outlet: 'Edible San Diego', action: 'Read the column', href: 'https://ediblesandiego.com/articles/the-sustainable-foodist-waste-not/' },
  { kind: 'Video', title: 'The Swafford Flow Cooking Show', outlet: 'YouTube', action: 'Watch the episode', href: 'https://www.youtube.com/watch?v=46Z_I_gpcGE' },
  { kind: 'Podcast', title: 'Why We Are Vegan', outlet: 'Vegan Insights, episode 3', action: 'Listen', href: 'https://whywearevegan.org/vegan-insights/03-liz-murphy/' },
  { kind: 'Podcast', title: 'Wellness in San Diego', outlet: 'Locally Well', action: 'Listen', href: 'https://www.locallywell.com/podcast-sustainability-is-sexy-liz-murphy-san-diego/' },
  { kind: 'Podcast', title: 'Corporate School Dropout', outlet: 'Episode 5', action: 'Listen', href: 'https://www.corporateschooldropout.com/episodes/lizmurphy/005' },
  { kind: 'Podcast', title: 'Vegan Danielle', outlet: 'Vegan Danielle Podcast', action: 'Listen', href: 'https://www.vegandanielle.com/listen' },
  { kind: 'Podcast', title: 'Vegan Bites With Nekei', outlet: 'Vegan Bites', action: 'Listen', href: 'https://www.veganbiteswithnekei.com/podcast/episode/46edb3f1/vegan-story-chef-author-turned-vegan-due-to-auto-immune-disease' },
  { kind: 'Podcast', title: 'Into the Blue Zone', outlet: 'Episode 13', action: 'Listen', href: 'https://anchor.fm/skyler-heyman/episodes/013-l-Liz-Murphy-Sustainability-is-Sexy--Santosha-Nutrition-e1bctpn' },
  { kind: 'Podcast', title: 'Holistic Wellness', outlet: 'The Alchemy of Things', action: 'Listen', href: 'https://podcasters.spotify.com/pod/show/the-alchemy-of-things/episodes/Plant-Based-Eating-for-sustainability-e25qlna' },
  { kind: 'Podcast', title: 'Sustainability is Sexy: The Podcast', outlet: 'Hosted by Liz', action: 'Listen', href: 'https://sustainabilityissexy.buzzsprout.com/1684042/8792770' },
];

const press = media.filter((m) => m.kind !== 'Podcast');
const podcasts = media.filter((m) => m.kind === 'Podcast');

export default function About() {
  return (
    <>
      <section className="sn-onband" aria-labelledby="hero-title" style={{ background: 'var(--band-forest)', color: 'var(--on-band)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: '72px 24px 0', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '40px 64px' }}>
          <div style={{ flex: '1 1 520px', minWidth: '0', alignSelf: 'center', display: 'flex', flexDirection: 'column', gap: '24px', paddingBottom: '24px' }}>
            <p className="eyebrow" style={{ margin: '0' }}>
              <span style={{ borderBottom: '3px solid var(--citrus)', paddingBottom: '4px' }}>About Liz</span>
            </p>
            <h1 id="hero-title" className="display" style={{ margin: '0' }}>Eating healthy heals <em>more than your body</em>.</h1>
            <p className="lead" style={{ margin: '0', maxWidth: '32em' }}>Liz Murphy is a plant-based educator and vegan chef, and the founder of Santosha Nutrition in Vista, California.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 24px', marginTop: '8px' }}>
              <Button variant="on-band" size="lg" href={ask('classes')}>{requestClass}</Button>
              <TextLink tone="on-band" href="/contact/">Contact Liz</TextLink>
            </div>
          </div>
          <div style={{ flex: '1 1 460px', minWidth: '0', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginBottom: '-96px' }}>
            <Photo src={asset('img/liz-portrait.jpg')} alt="Liz Murphy smiling in a navy blazer" loading="eager" fetchPriority="high" style={{ gridColumn: '1 / -1', display: 'block', width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', objectPosition: '50% 18%' }} />
            <Photo src={asset('img/liz-with-herbs.jpg')} alt="Liz smelling fresh herbs at a farmers market stall" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <Photo src={asset('img/liz-market-friends.jpg')} alt="Liz laughing with two vendors over carrots at the farmers market" sizes="(max-width: 700px) 50vw, 400px" loading="eager" style={{ display: 'block', width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <div aria-hidden="true" style={{ height: '96px', background: 'var(--surface)' }} />

      <section id="story" aria-labelledby="story-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', gap: '32px 72px' }}>
        <div style={{ flex: '1 1 360px', minWidth: '0', maxWidth: '440px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Her story</p>
          <h2 id="story-title" className="display" style={{ margin: '0' }}>Food that heals and nourishes.</h2>
        </div>
        <div style={{ flex: '1 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: 'var(--text-max)' }}>
          <p className="lead" style={{ margin: '0' }}>Liz’s own health struggles started her on a continual journey of experimentation and discovery. Living with food allergies and physical issues, she learned to use food to heal and nourish her body and soul.</p>
          <p className="body" style={{ margin: '0' }}>She studied hospitality at Northern Arizona University, then spent eight years in restaurants and hotels, building her knowledge of food and nutrition through study, practice and guidance from industry professionals. Travels through Asia, South America and beyond gave her an appreciation for how cultures around the world use food.</p>
          <p className="body" style={{ margin: '0' }}>{"Liz earned a Plant-Based Nutrition Certificate from eCornell’s Center for Nutrition Studies, then a Nutrition & Healthy Living Certificate in the same program. In 2021 she founded Sustainability is Sexy, an environmental nonprofit focused on waste diversion and zero-waste education."}</p>
        </div>
      </section>

      <section aria-label="Liz at work" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: '0 24px' }}>
        <div className="sn-card-row" style={{ '--sn-card-min': '260px' }}>
          <Photo src={asset('img/liz-at-the-market.jpg')} alt="Liz smiling over produce at a farmers market stall" style={{ display: 'block', width: '100%', height: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }} />
          <Photo src={asset('img/liz-on-the-farm.jpg')} alt="Liz picking vegetables in the farm rows with a basket" style={{ display: 'block', width: '100%', height: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }} />
          <figure style={{ margin: '0', position: 'relative' }}>
            <Photo src={asset('img/liz-garden-edible-sd.jpg')} alt="Liz in the garden holding a bowl of fresh greens" style={{ display: 'block', width: '100%', height: '100%', aspectRatio: '4 / 5', objectFit: 'cover' }} />
            <figcaption className="caption" style={{ position: 'absolute', left: '8px', bottom: '8px', padding: '2px 8px', borderRadius: 'var(--radius-sm)', background: 'var(--scrim)', color: 'var(--on-band)' }}>Photo: B. Vance for Edible San Diego</figcaption>
          </figure>
        </div>
      </section>

      <section className="sn-onband" aria-label="In Liz’s words" style={{ marginTop: 'clamp(56px, 7vw, 96px)', background: 'var(--band-aubergine)', color: 'var(--on-band)' }}>
        <figure className="sn-bigquote">
          <blockquote className="sn-bigquote__text">Eating more plants can change the world.</blockquote>
          <figcaption style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span className="label">— Liz Murphy</span>
            <span className="caption">Founder, Santosha Nutrition</span>
          </figcaption>
        </figure>
      </section>

      <section id="credentials" aria-labelledby="cred-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', gap: '32px 72px' }}>
        <div style={{ flex: '1 1 320px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Credentials</p>
          <h2 id="cred-title" className="display" style={{ margin: '0' }}>Training and work.</h2>
        </div>
        <div style={{ flex: '2 1 480px', minWidth: '0' }}>
          <ul style={{ listStyle: 'none', margin: '0', padding: '0', borderTop: '1px solid var(--line)' }}>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="label">Plant-Based Nutrition Certificate</span>
                <span className="caption" style={{ color: 'var(--ink-muted)' }}>eCornell, 2018</span>
              </span>
            </li>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="label">{"Nutrition & Healthy Living Certificate"}</span>
                <span className="caption" style={{ color: 'var(--ink-muted)' }}>eCornell, 2019</span>
              </span>
            </li>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="label">Founder, Sustainability is Sexy</span>
                <span className="caption" style={{ color: 'var(--ink-muted)' }}>Zero-waste nonprofit, 2021</span>
              </span>
              <TextLink href="https://www.sustainabilityissexy.org">Visit the nonprofit</TextLink>
            </li>
            <li style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <span style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="label">Sustainable Foodist columnist</span>
                <span className="caption" style={{ color: 'var(--ink-muted)' }}>Edible San Diego</span>
              </span>
              <TextLink href="https://ediblesandiego.com/articles/the-sustainable-foodist-waste-not/">Read her column</TextLink>
            </li>
          </ul>
        </div>
      </section>

      <section id="media" aria-labelledby="media-title" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
            <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>{"Media & podcasts"}</p>
            <h2 id="media-title" className="display" style={{ margin: '0' }}>Liz in the press.</h2>
          </div>
          {[['Press and video', press], ['Podcasts', podcasts]].map(([heading, items]) => (
            <div key={heading} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 className="heading-1" style={{ margin: '0' }}>{heading}</h3>
              <ul style={{ listStyle: 'none', margin: '0', padding: '0', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))', gap: '0 32px' }}>
                {items.map((m) => (
                  <li key={m.href} style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '16px 0', borderTop: '1px solid var(--line-strong)' }}>
                    {m.kind === 'Podcast' ? null : <span className="eyebrow" style={{ color: 'var(--aubergine)' }}>{m.kind}</span>}
                    <span className="heading-3">{m.title}</span>
                    <span className="body-sm" style={{ color: 'var(--ink-muted)' }}>{m.outlet}</span>
                    <TextLink href={m.href}>{m.action}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="testimonials" aria-labelledby="happy-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
          <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Happy clients</p>
          <h2 id="happy-title" className="display" style={{ margin: '0' }}>Kind words from Liz’s table.</h2>
        </div>
        <div className="sn-card-row" style={{ '--sn-card-min': '300px' }}>
          <Testimonial name="Josh Martyn" featured>I had no idea plant-based food could be so tasty. I highly recommend Liz!</Testimonial>
          <Testimonial name="Devra G." org="Weekend retreat host">If you want to move into a better way to feed yourself RUN to work with her while she still has time in her schedule, because she is in high demand.</Testimonial>
          <Testimonial name="Kirsten V." org="Galley Solutions">Liz is an incredibly knowledgeable and engaging teacher, and she took such care in working with me to customize the class for Galley’s needs.</Testimonial>
          <Testimonial name="Cassie C.">She is very clean, thorough, and explains cooking methods, nutrition, and where you can buy certain foods.</Testimonial>
          <Testimonial name="Ivette C.">Her cooking was so delicious, that I’m hiring her privately to teach me how to cook!</Testimonial>
          <Testimonial name="Elura M.">We were blessed with her Earth Fairy Vibe and all the love she put in each meal.</Testimonial>
        </div>
      </section>

      <Band tone="forest" eyebrow="Work with Liz" title="Find your santosha.">
        <p>Request a class, plan an event, or just say hello. Liz would love to hear from you.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px', marginTop: '32px' }}>
          <Button variant="on-band" href={ask('classes')}>{requestClass}</Button>
          <TextLink tone="on-band" href="/contact/">Contact Liz</TextLink>
        </div>
      </Band>
    </>
  );
}
