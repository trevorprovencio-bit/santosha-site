/*
 * Sends the contact form and newsletter sign-ups to Liz by email through FormSubmit
 * (https://formsubmit.co), a free form-to-email service; no account or server needed.
 * The address it posts to is VITE_FORM_ENDPOINT in .env.production.
 *
 * Messages are only really sent from a built site on a real host. In `npm run dev`,
 * and on localhost in general, sendToLiz() does nothing and reports success, so the
 * forms can be tried without emailing Liz.
 *
 * The first message ever sent makes FormSubmit email Liz an "Activate form" link.
 * She clicks it once, and every message after that is delivered.
 */
const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
const onLocalhost = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

export const formsLive = Boolean(import.meta.env.PROD && endpoint && !onLocalhost);

export function sendToLiz(fields) {
  if (!formsLive) return Promise.resolve({ skipped: true });
  const body = { _template: 'table', _captcha: 'false', ...fields };
  return fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  }).then((r) => r.json().catch(() => ({})).then((j) => {
    if (!r.ok || j.success === false || j.success === 'false') throw new Error(j.message || 'Send failed');
    return j;
  }));
}
