(() => {
  const form = document.querySelector('#enquiry-form');
  if (!form) return;

  const status = form.querySelector('#enquiry-status');
  const button = form.querySelector('button[type="submit"]');
  if (!status || !button) return;
  const endpoint = form.dataset.formspreeEndpoint;

  const showStatus = (message, state) => {
    status.hidden = !message;
    status.dataset.state = state || '';
    status.textContent = message;
    if (message) status.focus();
  };

  if (!endpoint) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const lines = ['Hi Paul, I would like to arrange a free 15-minute first conversation.'];
      for (const [field, label] of [
        ['name', 'Name'], ['email', 'Email'], ['business', 'Business'],
        ['phone', 'Phone'], ['industry', 'Industry'], ['structure', 'Structure'],
        ['turnover', 'Turnover'], ['service', 'Service'], ['message', 'What I need help with']
      ]) {
        const value = String(data.get(field) || '').trim();
        if (value) lines.push(label + ': ' + value);
      }
      const url = 'https://wa.me/61400352058?text=' + encodeURIComponent(lines.join('\n'));
      showStatus('WhatsApp opens with your details. Please press Send there to complete your request. ', 'info');
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Open WhatsApp again';
      status.append(link);
      window.open(url, '_blank', 'noopener');
    });
    return;
  }

  const originalLabel = button.innerHTML;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
      showStatus('This form is unavailable. Please email info@everywhenadvisory.com.au or call 0400 352 058.', 'error');
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending…';
    showStatus('', '');
    const data = new FormData(form);
    data.set('subject', 'Free consultation enquiry | Everywhen Advisory');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Submission was not accepted');
      form.reset();
      showStatus('Thanks — your request has been submitted. Paul normally replies within one business day. This does not book an appointment instantly.', 'success');
    } catch {
      showStatus('Your request was not sent. Please try again or email info@everywhenadvisory.com.au.', 'error');
    } finally {
      button.disabled = false;
      button.innerHTML = originalLabel;
    }
  });
})();
