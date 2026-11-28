(() => {
  const reviewButton = document.querySelector('.review-widget-toggle');
  const reviewPanel = document.querySelector('#review-widget-panel');
  const chatButton = document.querySelector('.float-chat');
  const chatPanel = document.querySelector('#chat-panel');
  if (!reviewButton || !reviewPanel || !chatButton || !chatPanel) return;

  function showReview(open) {
    reviewPanel.hidden = !open;
    reviewButton.setAttribute('aria-expanded', String(open));
    if (open) showChat(false);
  }
  function showChat(open) {
    chatPanel.hidden = !open;
    chatButton.setAttribute('aria-expanded', String(open));
    if (open) showReview(false);
  }

  reviewButton.addEventListener('click', () => showReview(reviewPanel.hidden));
  chatButton.addEventListener('click', () => showChat(chatPanel.hidden));
  document.querySelector('.review-widget-close')?.addEventListener('click', () => {
    showReview(false);
    reviewButton.focus();
  });
  document.querySelector('.chat-close')?.addEventListener('click', () => {
    showChat(false);
    chatButton.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!reviewPanel.hidden) { showReview(false); reviewButton.focus(); }
    if (!chatPanel.hidden) { showChat(false); chatButton.focus(); }
  });

  const answers = {
    services: 'Paul helps with business accounting and tax, bookkeeping, BAS and payroll, tax planning and structure, catch-up and ATO matters, and business advisory. The right scope depends on your business.',
    fees: 'Starting fees are shown on the Fees page. Paul confirms eligibility, scope, any extra costs and the final fee in a written proposal after your free first consultation.',
    meeting: 'Most services can be delivered online across Australia. In-person meetings may be available by arrangement at the Bundall office on the Gold Coast.'
  };
  document.querySelectorAll('#chat-panel [data-answer]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelector('#chat-panel .chat-answer').textContent = answers[button.dataset.answer] || '';
    });
  });
})();
