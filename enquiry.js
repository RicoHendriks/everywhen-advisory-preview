(() => {
  const form = document.querySelector('#enquiry-form');
  if (!form) return;

  const status = form.querySelector('#enquiry-status');
  const emailButton = form.querySelector('.form-email-submit');
  const whatsappButton = form.querySelector('.form-whatsapp');
  if (!status || !emailButton || !whatsappButton) return;
  const endpoint = form.dataset.formspreeEndpoint || '';
  const emailReady = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint);
  if (emailReady) {
    emailButton.hidden = false;
    form.dataset.emailReady = 'true';
  }

  const showStatus = (message, state) => {
    status.hidden = !message;
    status.dataset.state = state || '';
    status.textContent = message;
    if (message) status.focus();
  };

  const openWhatsApp = () => {
      if (!form.reportValidity()) return;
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
  };

  whatsappButton.addEventListener('click', openWhatsApp);

  const originalLabel = emailButton.innerHTML;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!emailReady) {
      openWhatsApp();
      return;
    }
    if (!form.reportValidity()) return;

    emailButton.disabled = true;
    emailButton.textContent = 'Sending…';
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
      emailButton.disabled = false;
      emailButton.innerHTML = originalLabel;
    }
  });
})();
