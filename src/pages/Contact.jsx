import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button, TextLink, FaqItem, TextField } from '../components/index.js';
import { sendToLiz } from '../forms.js';
import { asset, interests, topics } from '../site.js';

export default function Contact() {
  // Links like /contact/?interest=classes&topic=virtual#form arrive with the choice made.
  const [params] = useSearchParams();
  const interest = interests[params.get('interest')] || '';
  const topic = topics[params.get('topic')] || '';
  const messageHint = params.get('interest') === 'cookbook'
    ? 'How many copies you’d like, and where to send them.'
    : 'Dates, number of guests, allergies, anything that helps.';

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  function sendMessage(e) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const val = (id) => form.querySelector('#' + id).value.trim();
    const name = val('name'), email = val('email'), message = val('message');
    const picked = [...form.querySelectorAll('input[name="interest"]:checked')].map((c) => c.value);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please add your name and an email address like name@example.com.');
      return;
    }
    setSending(true);
    setError('');
    sendToLiz({
      _subject: 'New message from ' + name + ' (santoshanutrition.com)',
      _replyto: email,
      name, email,
      interests: picked.join(', ') || 'Not specified',
      ...(topic ? { asking_about: topic } : {}),
      message: message || '(no message)',
    }).then(() => { setSent(true); setSending(false); })
      .catch(() => { setSending(false); setError('Your message didn’t go through. Please try again, or email Liz at liz@santoshanutrition.com.'); });
  }
  const formHidden = sent;
  const doneHidden = !sent;
  const errorHidden = !error;
  const errorText = error;

  return (
    <>
      <section id="contact" aria-labelledby="contact-title" style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '48px 72px' }}>
        <div style={{ flex: '1 1 400px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Contact Chef Liz</p>
          <h1 id="contact-title" className="display" style={{ margin: '0' }}>How can I help you find your santosha?</h1>
          <p className="lead" style={{ margin: '0', maxWidth: '34em', color: 'var(--ink-muted)' }}>Tell me a little about what you’re planning, and I’ll be in touch soon.</p>
          <dl style={{ margin: '8px 0 0', padding: '0', borderTop: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <dt className="label">Home base</dt>
              <dd className="body-sm" style={{ margin: '0', color: 'var(--ink-muted)' }}>Vista, California</dd>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 16px', padding: '12px 0', borderBottom: '1px solid var(--line)' }}>
              <dt className="label">Serving</dt>
              <dd className="body-sm" style={{ margin: '0', color: 'var(--ink-muted)' }}>North County San Diego, and online</dd>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '4px 16px', padding: '4px 0', borderBottom: '1px solid var(--line)' }}>
              <dt className="label">Follow along</dt>
              <dd style={{ margin: '0' }}>
                <TextLink href="https://www.instagram.com/santoshanutrition">Instagram</TextLink>
              </dd>
            </div>
          </dl>
        </div>
        <div id="form" style={{ scrollMarginTop: '24px', flex: '1 1 520px', minWidth: '0', border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', background: 'var(--surface-raised)', padding: 'clamp(24px, 4vw, 40px)' }}>
          <div hidden={formHidden}>
            <form key={params.toString()} aria-labelledby="form-title" onSubmit={sendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <h2 id="form-title" className="heading-1" style={{ margin: '0' }}>Send Liz a message</h2>
              {topic ? <p className="body-sm" style={{ margin: '0', color: 'var(--ink-muted)' }}>You’re asking about: <strong style={{ color: 'var(--ink)' }}>{topic}</strong></p> : null}
              <TextField id="name" label="Name" autoComplete="name" />
              <TextField id="email" label="Email address" type="email" autoComplete="email" />
              <fieldset style={{ margin: '0', padding: '0', border: '0', display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '0' }}>
                <legend className="label" style={{ padding: '0', marginBottom: '12px' }}>I’m interested in help with</legend>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px' }}>
                  <label htmlFor="interest-0" style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '48px', padding: '0 16px', border: '1px solid var(--line-strong)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-raised)', cursor: 'pointer' }}>
                    <input id="interest-0" type="checkbox" name="interest" value="Cooking classes" defaultChecked={interest === 'Cooking classes'} style={{ width: '20px', height: '20px', margin: '0', accentColor: 'var(--forest)' }} />
                    <span className="body-sm">Cooking classes</span>
                  </label>
                  <label htmlFor="interest-1" style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '48px', padding: '0 16px', border: '1px solid var(--line-strong)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-raised)', cursor: 'pointer' }}>
                    <input id="interest-1" type="checkbox" name="interest" value="Catering & events" defaultChecked={interest === 'Catering & events'} style={{ width: '20px', height: '20px', margin: '0', accentColor: 'var(--forest)' }} />
                    <span className="body-sm">{"Catering & events"}</span>
                  </label>
                  <label htmlFor="interest-2" style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '48px', padding: '0 16px', border: '1px solid var(--line-strong)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-raised)', cursor: 'pointer' }}>
                    <input id="interest-2" type="checkbox" name="interest" value="Farm-to-table experience" defaultChecked={interest === 'Farm-to-table experience'} style={{ width: '20px', height: '20px', margin: '0', accentColor: 'var(--forest)' }} />
                    <span className="body-sm">Farm-to-table experience</span>
                  </label>
                  <label htmlFor="interest-3" style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '48px', padding: '0 16px', border: '1px solid var(--line-strong)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-raised)', cursor: 'pointer' }}>
                    <input id="interest-3" type="checkbox" name="interest" value="Menu consulting" defaultChecked={interest === 'Menu consulting'} style={{ width: '20px', height: '20px', margin: '0', accentColor: 'var(--forest)' }} />
                    <span className="body-sm">Menu consulting</span>
                  </label>
                  <label htmlFor="interest-4" style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '48px', padding: '0 16px', border: '1px solid var(--line-strong)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-raised)', cursor: 'pointer' }}>
                    <input id="interest-4" type="checkbox" name="interest" value="Kitchen Contentment cookbook" defaultChecked={interest === 'Kitchen Contentment cookbook'} style={{ width: '20px', height: '20px', margin: '0', accentColor: 'var(--forest)' }} />
                    <span className="body-sm">Kitchen Contentment cookbook</span>
                  </label>
                  <label htmlFor="interest-5" style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '48px', padding: '0 16px', border: '1px solid var(--line-strong)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-raised)', cursor: 'pointer' }}>
                    <input id="interest-5" type="checkbox" name="interest" value="Something else" defaultChecked={interest === 'Something else'} style={{ width: '20px', height: '20px', margin: '0', accentColor: 'var(--forest)' }} />
                    <span className="body-sm">Something else</span>
                  </label>
                </div>
              </fieldset>
              <TextField id="message" label="Your message" optional multiline rows="5" hint={messageHint} />
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
                <p hidden={errorHidden} role="alert" className="body-sm" style={{ margin: '0', flexBasis: '100%', color: 'var(--pomegranate, #971019)' }}>{errorText}</p>
                <Button type="submit">Send message</Button>
                <TextLink href="#disclaimer">Medical disclaimer</TextLink>
              </div>
            </form>
          </div>
          <div hidden={doneHidden} role="status">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '24px 0' }}>
              <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>Message sent</p>
              <p className="heading-1" style={{ margin: '0' }}>Thank you! Liz will be in touch with you soon.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" style={{ background: 'var(--surface-sunk)' }}>
        <div style={{ maxWidth: 'var(--layout-max)', margin: '0 auto', padding: 'clamp(56px, 7vw, 96px) 24px', display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '40px 72px' }}>
          <div style={{ flex: '1 1 340px', minWidth: '0', maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '760px' }}>
              <p className="eyebrow" style={{ margin: '0', color: 'var(--forest)' }}>FAQ</p>
              <h2 id="faq-title" className="display" style={{ margin: '0' }}>Questions, answered.</h2>
              <p className="body" style={{ margin: '0', maxWidth: 'var(--text-max)', color: 'var(--ink-muted)' }}>Have another question? Send it with the form above.</p>
            </div>
            <img src={asset('img/liz-market-friends.jpg')} alt="Liz laughing with two vendors over carrots at the farmers market" style={{ display: 'block', width: '100%', aspectRatio: '3 / 2', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: '2 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
            <FaqItem question="Do I have to become a vegan?" defaultOpen>
              <p>Of course not! Your diet is your choice. I’m here to give you information and guide you on your own journey. I don’t expect everyone I work with to cut out all animal products, but my goal is to help you find the food choices that are best for you and for the planet, and to live by three words: eat more plants.</p>
            </FaqItem>
            <FaqItem question="Why should I eat more plants?">
              <p>Most people come to plants for one of three reasons: their own health, care for the environment or love of animals. Eating more plants is one of the best things you can do for your health, today and in the future, and eating fewer animal products is better for the planet too.</p>
            </FaqItem>
            <FaqItem question="How do I even start?">
              <p>Deciding to eat more fruits and vegetables can feel hard, especially when you don’t know where to begin. That’s why I’m here, with guidance, cooking classes and resources to help you start.</p>
            </FaqItem>
            <FaqItem question="How much does a cooking class cost?">
              <p>In-person classes are $100/guest ($125 minimum) and include the ingredients, equipment, three dishes and digital recipes. Virtual classes are $150/class for you and up to 10 friends. Interactive dinners are $110/guest for groups of 5–15.</p>
            </FaqItem>
            <FaqItem question="How many guests can you cater for?">
              <p>Santosha caters events for 10 to 1,000 guests, with plated, buffet or food vending service. Every event is different, so send the details and Liz will get back to you with pricing.</p>
            </FaqItem>
            <FaqItem question="Can I give a class as a gift?">
              <p>Yes. Cooking class gift certificates are $125.00 for one guest and $200.00 for two, and you can order them on the cookbook page.</p>
            </FaqItem>
            <div id="disclaimer" style={{ marginTop: '32px', padding: '20px 24px', borderLeft: '4px solid var(--citrus)', background: 'var(--surface-raised)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p className="label" style={{ margin: '0' }}>Medical disclaimer</p>
              <p className="body-sm" style={{ margin: '0', color: 'var(--ink-muted)' }}>Liz Murphy is not a doctor or a dietitian. What you read here and learn in her classes is for education only, and doesn’t replace advice from your doctor.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
