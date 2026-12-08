import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { sendToLiz } from '../forms.js';
import { Button } from './Button.jsx';
import { TextField } from './TextField.jsx';
import { cx, useId } from './util.js';

/* NewsletterSignup: email sign-up panel with its success message. */
export function NewsletterSignup({ title = 'Get the newsletter', description = 'Stay up to date with news, event pre-sales and plant-based tips!',
  buttonLabel = 'Sign up', successMessage = 'Yay plants! Thank you for subscribing!', privacyNote = 'We respect your privacy.',
  initialState = 'idle', onSubscribe, className }) {
  const [state, setState] = useState(initialState);
  const [email, setEmail] = useState('');
  const fieldId = useId('sn-news');
  const { pathname } = useLocation();

  function submit(e) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState('error');
      const field = document.getElementById(fieldId);
      if (field) field.focus();
      return;
    }
    if (onSubscribe) onSubscribe(email);
    setState('sending');
    sendToLiz({ _subject: 'New newsletter sign-up', email, page: pathname })
      .then(() => setState('success'))
      .catch(() => setState('failed'));
  }

  if (state === 'success') {
    return (
      <section className={cx('sn-news', 'sn-news--done', className)} aria-live="polite">
        <p className="heading-2 sn-news__done">{successMessage}</p>
      </section>
    );
  }
  return (
    <section className={cx('sn-news', className)}>
      <div className="sn-news__head">
        <h2 className="heading-2 sn-news__title">{title}</h2>
        <p className="body sn-news__desc">{description}</p>
      </div>
      <form className="sn-news__form" onSubmit={submit} noValidate>
        <TextField id={fieldId} label="Email address" type="email" autoComplete="email" value={email}
          onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle'); }}
          error={state === 'error' ? 'Enter an email address like name@example.com.'
            : state === 'failed' ? 'That didn’t go through. Try again, or email liz@santoshanutrition.com.' : null} />
        <Button type="submit" variant="primary" className="sn-news__btn" disabled={state === 'sending'}>
          {state === 'sending' ? 'Signing up…' : buttonLabel}
        </Button>
      </form>
      <p className="caption sn-news__fine">{privacyNote}</p>
    </section>
  );
}
