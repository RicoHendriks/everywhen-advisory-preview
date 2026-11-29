(() => {
  'use strict';
  const tablist = document.querySelector('.fee-tabs');
  if (tablist) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    function activate(tab, focus = false) {
      for (const item of tabs) {
        const active = item === tab;
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
      }
      if (focus) tab.focus();
    }
    tablist.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab && tablist.contains(tab)) activate(tab);
    });
    tablist.addEventListener('keydown', (event) => {
      const current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      let next = current;
      if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      activate(tabs[next], true);
    });
  }

  const root = document.querySelector('.fees-estimator');
  if (!root) return;
  const selected = name => root.querySelector('input[name="' + name + '"]:checked')?.value;
  const total = document.getElementById('fee-total');
  const period = document.getElementById('fee-period');
  const breakdown = document.getElementById('fee-breakdown');
  const caveat = document.getElementById('fee-caveat');
  const staff = document.getElementById('fee-staff');
  const frequency = document.getElementById('fee-frequency');
  const accounting = {low:{essentials:270,business:320,premium:380},mid:{essentials:360,business:500,premium:590}};
  const bookkeeping = {low:{none:0,quarterly:270,monthly:500,growth:720},high:{none:0,quarterly:630,monthly:860,growth:1170}};
  const solePlans = {startup:450,growth:680,scale:1350};
  const runs = {weekly:52,fortnightly:26,monthly:12};
  const money = amount => 'A$' + Math.round(amount).toLocaleString('en-AU');
  function update() {
    const sole = selected('entity') === 'sole';
    const bookPlan = selected('books');
    root.querySelector('[data-group="turnover"]').hidden = sole;
    root.querySelector('[data-group="support"]').hidden = sole;
    root.querySelector('[data-group="books"]').hidden = sole;
    root.querySelector('[data-group="books-turnover"]').hidden = sole || bookPlan === 'none';
    root.querySelector('[data-group="sole-plan"]').hidden = !sole;
    root.querySelector('.estimate-staff').hidden = sole;
    if (sole) {
      const plan = selected('sole-plan'), fee = solePlans[plan];
      total.textContent = money(fee);
      period.textContent = 'per year + GST';
      breakdown.textContent = 'Sole trader or partnership ' + (plan === 'startup' ? 'Start-up' : plan === 'growth' ? 'Growth' : 'Scale') + ' plan.';
      caveat.textContent = 'Plan eligibility and work differ. Paul confirms the suitable plan and exact scope in writing; turnover over A$250,000 requires a custom quote.';
      return;
    }
    const turnover = selected('turnover');
    if (turnover === 'high') {
      total.textContent = 'Custom quote'; period.textContent = '';
      breakdown.textContent = 'Company or trust turnover above A$2 million needs a tailored scope.';
      caveat.textContent = 'Paul confirms accounting, bookkeeping and payroll fees in writing after reviewing the work needed.';
      return;
    }
    const base = accounting[turnover][selected('support')];
    const books = bookkeeping[selected('books-turnover')][bookPlan];
    const employees = Math.min(100, Math.max(0, parseInt(staff.value, 10) || 0));
    const payroll = employees * 27 * runs[frequency.value] / 12;
    total.textContent = money(base + books + payroll);
    period.textContent = 'indicative monthly total + GST';
    const parts = ['Accounting & tax ' + money(base) + '/month'];
    if (books) parts.push('bookkeeping ' + money(books) + '/month');
    if (employees) parts.push('extra payroll approx. ' + money(payroll) + '/month');
    breakdown.textContent = parts.join(' · ');
    caveat.textContent = books
      ? 'This sums published fees before any overlapping BAS work is removed. Payroll is A$27 per extra employee per pay run. Paul confirms the final combined scope and fee in writing.'
      : 'Payroll is A$27 per extra employee per pay run. The total is a monthly equivalent; Paul confirms the exact scope and fee in writing.';
  }
  root.addEventListener('change', update);
  staff.addEventListener('input', update);
  update();
})();
