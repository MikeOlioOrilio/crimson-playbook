'use strict';

{
  const targets = document.querySelectorAll('[data-company-document-price]');
  if (targets.length) {
    void fetch('https://learn.realknowledgeonline.com/api/company-documents', {
      method: 'POST',
      credentials: 'omit',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({action: 'catalog'})
    }).then(response => response.ok ? response.json() : null).then(result => {
      const catalog = result?.catalog;
      const starter = catalog?.plans?.find(plan => plan.tier === 'small');
      if (!Number.isSafeInteger(starter?.monthlyCents) || !Number.isSafeInteger(starter?.includedSeats) ||
          !Number.isSafeInteger(catalog?.fees?.certification) || !Number.isSafeInteger(catalog?.fees?.qa)) return;

      const currency = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
      for (const target of targets) {
        const certification = target.dataset.companyDocumentPrice === 'certification';
        const setup = certification ? catalog.fees.certification : catalog.fees.qa;
        const included = certification ? 'Includes up to 15 assessment questions.' : 'Includes a shared company question allowance.';
        target.textContent = currency.format(setup / 100) + ' one-time document setup, plus company plans from ' +
          currency.format(starter.monthlyCents / 100) + '/month for up to ' + starter.includedSeats + ' employees. ' +
          included + ' Prices before tax.';
      }
    }).catch(() => {});
  }
}
