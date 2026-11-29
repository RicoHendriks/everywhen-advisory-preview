(() => {
  'use strict';
  const root = document.querySelector('.fees-estimator');
  if (!root) return;
  const selected = name => root.querySelector('input[name="' + name + '"]:checked')?.value;
  const total = document.getElementById('fee-total');
  const period = document.getElementById('fee-period');
  const breakdown = document.getElementById('fee-breakdown');
  const caveat = document.getElementById('fee-caveat');
  const staff = document.getElementById('fee-staff');
  const frequency = document.getElementById('fee-frequency');
  const other = document.getElementById('fee-other-service');
  const money = amount => 'A$' + Math.round(amount).toLocaleString('en-AU');
  const accounts = {
    low: {essentials:270, business:320, premium:380},
    mid: {essentials:360, business:500, premium:590}
  };
  const books = {
    low: {essentials:270, business:500, growth:720},
    high: {essentials:630, business:860, growth:1170}
  };
  const sole = {startup:450, growth:680, scale:1350};
  const investment = {essentials:140, investor:200, premium:320};
  const smsf = {essentials:2250, complex:3150};
  const runs = {weekly:52, fortnightly:26, monthly:12};
  function show(key, visible) {
    root.querySelector('[data-group="' + key + '"]').hidden = !visible;
  }
  function setResult(amount, interval, detail, note) {
    total.textContent = amount;
    period.textContent = interval;
    breakdown.textContent = detail;
    caveat.textContent = note;
  }
  function payrollFee() {
    const employees = Math.min(100, Math.max(0, parseInt(staff.value, 10) || 0));
    return {employees, monthly: employees * 27 * runs[frequency.value] / 12};
  }
  function update() {
    const category = selected('entity');
    const addon = selected('books');
    show('turnover', category === 'company');
    show('support', category === 'company');
    show('books', category === 'company');
    show('books-turnover', category === 'company' && addon !== 'none');
    show('sole-plan', category === 'sole');
    show('standalone-book-turnover', category === 'bookkeeping');
    show('standalone-book-plan', category === 'bookkeeping');
    show('investment-plan', category === 'investment');
    show('smsf-plan', category === 'smsf');
    show('other-service', category === 'other');
    root.querySelector('.estimate-staff').hidden = !['company', 'bookkeeping'].includes(category);

    if (category === 'company') {
      const band = selected('turnover');
      if (band === 'high') {
        setResult('Custom quote', '', 'Company or trust turnover over A$2 million needs a tailored scope.',
          'Paul confirms the accounting, bookkeeping and payroll fee in a written proposal.');
        return;
      }
      const base = accounts[band][selected('support')];
      const bookFee = addon === 'none' ? 0 : books[selected('books-turnover')][addon];
      const payroll = payrollFee();
      const parts = ['Accounting & tax ' + money(base) + '/month'];
      if (bookFee) parts.push('bookkeeping ' + money(bookFee) + '/month');
      if (payroll.employees) parts.push('extra payroll approx. ' + money(payroll.monthly) + '/month');
      setResult(money(base + bookFee + payroll.monthly), 'indicative monthly total + GST', parts.join(' · '),
        bookFee
          ? 'This adds the published fees before any overlapping BAS work is removed. Extra payroll is A$27 per employee per pay run. Paul confirms the final combined scope and fee in writing.'
          : 'Extra payroll is A$27 per employee per pay run. This is a monthly equivalent; Paul confirms the exact scope and fee in writing.');
      return;
    }
    if (category === 'sole') {
      const plan = selected('sole-plan');
      if (plan === 'quote') {
        setResult('Custom quote', '', 'Sole trader or partnership turnover over A$250,000.',
          'Paul reviews the entity, records and work needed before providing a written price.');
      } else {
        const label = plan === 'startup' ? 'Start-up' : plan === 'growth' ? 'Growth' : 'Scale';
        setResult(money(sole[plan]), 'per year + GST', label + ' plan for a sole trader or partnership.',
          'Plan eligibility and inclusions differ. Paul confirms the suitable plan and exact scope in writing.');
      }
      return;
    }
    if (category === 'bookkeeping') {
      const band = selected('standalone-book-turnover');
      const plan = selected('standalone-book-plan');
      const base = books[band][plan];
      const payroll = payrollFee();
      const parts = ['Bookkeeping ' + money(base) + '/month'];
      if (payroll.employees) parts.push('extra payroll approx. ' + money(payroll.monthly) + '/month');
      setResult(money(base + payroll.monthly), 'indicative monthly total + GST', parts.join(' · '),
        'Extra payroll is A$27 per employee per pay run beyond one or two directors. Annual accounts and tax returns are separate unless agreed in writing.');
      return;
    }
    if (category === 'investment') {
      const plan = selected('investment-plan');
      setResult(money(investment[plan]), 'per month + GST', plan[0].toUpperCase() + plan.slice(1) + ' investment entity plan.',
        'The final work, entity count and fee are confirmed in a written proposal.');
      return;
    }
    if (category === 'smsf') {
      const plan = selected('smsf-plan');
      if (plan === 'quote') {
        setResult('Custom quote', '', 'SMSF with more than five assets.',
          'Paul confirms the scope, fees and any independent audit charge in writing.');
      } else {
        setResult(money(smsf[plan]), 'per year + GST',
          (plan === 'essentials' ? 'Essentials: up to two assets.' : 'Complex: three to five assets.'),
          'Independent audit fees and any work beyond the agreed SMSF scope are confirmed separately.');
      }
      return;
    }
    if (category === 'other') {
      const option = other.selectedOptions[0];
      const price = Number(option.dataset.price);
      const hourly = option.dataset.period === 'hour';
      const label = option.textContent.replace(/ · A\$[\d,]+$/, '');
      setResult(money(price), hourly ? 'per hour + GST' : 'one-off + GST', label + '.',
        'Applicable government or third-party charges and the final scope are confirmed before paid work begins.');
    }
  }
  root.addEventListener('change', update);
  staff.addEventListener('input', update);
  update();
})();
