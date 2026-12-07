/*
 * Sends the contact form and newsletter sign-ups to Liz by email through FormSubmit
 * (https://formsubmit.co), a free form-to-email service; no account or server needed.
 *
 * The first message ever sent makes FormSubmit email santoshanutrition@gmail.com an
 * "Activate form" link. Liz clicks it once, and every message after that is delivered.
 * FormSubmit's activation email also gives a random alias for the address; it can
 * replace the address below so it doesn't appear in the page source.
 */
window.SANTOSHA_FORM_ENDPOINT = 'https://formsubmit.co/ajax/santoshanutrition@gmail.com';

window.santoshaSend = function (fields) {
  var body = Object.assign({ _template: 'table', _captcha: 'false' }, fields);
  return fetch(window.SANTOSHA_FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body)
  }).then(function (r) {
    return r.json().catch(function () { return {}; }).then(function (j) {
      if (!r.ok || j.success === false || j.success === 'false') throw new Error(j.message || 'Send failed');
      return j;
    });
  });
};
