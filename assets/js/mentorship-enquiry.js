(() => {
  'use strict';
  const form = document.querySelector('#mentorshipEnquiry');
  if (!form) return;
  const status = document.querySelector('#enquiryStatus');
  const button = form.querySelector('[type="submit"]');
  const originalButtonContent = button.innerHTML;
  let token = '', widget, busy = false, sent = false;
  const notice = (message, error = false) => {
    status.textContent = message;
    status.classList.toggle('is-error', error);
  };
  const resetVerification = () => {
    token = '';
    button.disabled = true;
    if (widget !== undefined && window.turnstile) window.turnstile.reset(widget);
  };
  async function initialise() {
    try {
      const response = await fetch('/api/applications', {credentials: 'same-origin', cache: 'no-store'});
      const config = await response.json().catch(() => null);
      if (!response.ok || !config?.success || !config.site_key) throw new Error(config?.message || 'Secure verification is unavailable. Please email support@nitishfx.com.');
      await new Promise((resolve, reject) => {
        if (window.turnstile) return resolve();
        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.onload = resolve;
        script.onerror = () => reject(new Error('Verification could not load. Check your connection, refresh, or email support@nitishfx.com.'));
        document.head.append(script);
      });
      widget = window.turnstile.render('#enquiryVerification', {
        sitekey: config.site_key, theme: 'auto',
        callback(value) { token = value; button.disabled = busy || sent; notice('Ready to submit your application.'); },
        'expired-callback'() { token = ''; button.disabled = true; notice('Please complete verification again.'); },
        'error-callback'() { token = ''; button.disabled = true; notice('Verification failed. Refresh this page or email support@nitishfx.com.', true); }
      });
      notice('Please complete human verification to send your request.');
    } catch (error) { notice(error.message || 'Unable to load verification. Please email support@nitishfx.com.', true); }
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || sent || !form.reportValidity()) return;
    if (!token) { notice('Please complete human verification.', true); return; }
    busy = true; button.disabled = true; button.textContent = 'SUBMITTING APPLICATION…';
    notice('Sending securely. Please keep this page open.');
    const values = Object.fromEntries(new FormData(form));
    values.consent = form.elements.consent.checked;
    values.form_type = form.dataset.formType || 'private-mentorship-enquiry';
    values.turnstile_token = token;
    try {
      const response = await fetch('/api/applications', {
        method: 'POST', credentials: 'same-origin',
        headers: {'Content-Type': 'application/json'}, body: JSON.stringify(values)
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(result?.message || 'We could not confirm your submission. Please contact support@nitishfx.com before sending again.');
      }
      sent = true;
      document.querySelector('#enquiryReceipt').textContent = result.application_id
        ? `Request reference: #${result.application_id}. Keep this number for your records.`
        : 'Your application has been received.';
      form.hidden = true;
      const success = document.querySelector('#enquirySuccess');
      success.hidden = false;
      success.focus();
      form.reset();
      token = '';
    } catch (error) {
      notice(error.message || 'We could not confirm delivery. Please email support@nitishfx.com before retrying.', true);
      resetVerification(); // One-use tokens cannot be reused after a failed attempt.
    } finally {
      busy = false;
      button.innerHTML = originalButtonContent;
      button.disabled = sent || !token;
    }
  });
  initialise();
})();
