(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.RealKnowledgeCertificationFilters = api; api.start(document, window); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const topics = Object.freeze({
    all: 'All topics',
    ai: 'Artificial Intelligence',
    management: 'Business Management',
    security: 'Data Security',
    fraud: 'Fraud & Scam Prevention',
    finance: 'Personal Finance'
  });
  // Topics overlap intentionally; they do not change the product's audience,
  // permission, price, certificate identity or enrollment route.
  const courseTopics = Object.freeze({
    'personal-finance-certification': ['finance'],
    'personal-safe-ai-use-certification': ['ai', 'security'],
    'personal-scam-prevention-certification': ['fraud', 'security'],
    'general-ai-certification': ['ai'],
    'security-certification': ['security'],
    'business-ethics-certification': ['management'],
    'payment-card-security-certification': ['security', 'fraud'],
    'workplace-information-protection-certification': ['security'],
    'ai-fraud-prevention-certification': ['ai', 'fraud', 'security'],
    'managing-ai-certification': ['ai', 'management'],
    'safe-ai-agents-certification': ['ai', 'security'],
    'business-finance-certification': ['management'],
    'business-marketing-certification': ['management'],
    'business-leadership-certification': ['management'],
    'business-strategy-certification': ['management'],
    'business-operations-certification': ['management'],
    'business-data-certification': ['management', 'ai']
  });
  const courseKeywords = Object.freeze({
    'general-ai-certification': 'models hallucinations prompts tokens privacy',
    'security-certification': 'MFA multifactor authentication passwords phishing',
    'personal-safe-ai-use-certification': 'models hallucinations tokens privacy personal information',
    'workplace-information-protection-certification': 'PII privacy confidential records data sharing',
    'payment-card-security-certification': 'PCI DSS cardholder payments',
    'ai-fraud-prevention-certification': 'BEC business email compromise impersonation deepfakes',
    'safe-ai-agents-certification': 'automation permissions prompt injection',
    'business-finance-certification': 'MBA ratios liquidity quick ratio working capital',
    'business-marketing-certification': 'MBA marketing KPIs customer acquisition cost',
    'business-leadership-certification': 'MBA leadership delegation change management',
    'business-strategy-certification': 'MBA strategy SWOT due diligence',
    'business-operations-certification': 'MBA operations projects process quality',
    'business-data-certification': 'MBA data analytics dashboards technology'
  });
  const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
  function matches(id, text, topic = 'all', query = '') {
    if (!Object.hasOwn(topics, topic)) return false;
    if (topic !== 'all' && !(courseTopics[id] ?? []).includes(topic)) return false;
    const haystack = normalize(text + ' ' + (courseKeywords[id] ?? ''));
    return normalize(query).split(' ').filter(Boolean).every(word => haystack.includes(word));
  }
  function start(document, window) {
    const controls = document.getElementById('certification-filters');
    if (!controls || controls.dataset.ready === 'true') return false;
    const cards = [...document.querySelectorAll('.certification-choice[data-product-id]')];
    const groups = [...document.querySelectorAll('.certification-focus-group')];
    const grid = document.querySelector('.certification-focus-grid');
    const preparation = document.getElementById('mba-refreshers');
    const refreshers = cards.filter(card => card.querySelector('.certification-refresher-purpose'));
    const search = document.getElementById('certification-search');
    const result = document.getElementById('certification-filter-result');
    const empty = document.getElementById('certification-filter-empty');
    const buttons = [...controls.querySelectorAll('[data-certification-topic]')];
    if (!cards.length || !grid || !search || !result || !empty || buttons.length !== Object.keys(topics).length) return false;
    // Leave the complete readable catalog visible if metadata is incomplete.
    if (cards.some(card => !Object.hasOwn(courseTopics, card.dataset.productId))) return false;
    let selected = 'all';
    const text = new Map(cards.map(card => [card, card.textContent + ' ' + courseTopics[card.dataset.productId].map(key => topics[key]).join(' ')]));
    function render() {
      let visible = 0;
      for (const card of cards) {
        card.hidden = !matches(card.dataset.productId, text.get(card), selected, search.value);
        if (!card.hidden) visible++;
      }
      for (const group of groups) group.hidden = !cards.some(card => group.contains(card) && !card.hidden);
      grid.dataset.visibleGroups = String(groups.filter(group => !group.hidden).length);
      if (preparation) preparation.hidden = !refreshers.some(card => !card.hidden);
      grid.hidden = visible === 0;
      empty.hidden = visible !== 0;
      result.textContent = 'Showing ' + visible + ' of ' + cards.length + ' certifications' + (selected === 'all' ? '.' : ' in ' + topics[selected] + '.');
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.certificationTopic === selected));
    }
    function clear() { selected = 'all'; search.value = ''; render(); }
    function revealHash(hash = window.location.hash) {
      let id; try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      const card = target?.closest('.certification-choice');
      const group = target?.closest('.certification-focus-group');
      if (!card && !group) return;
      if (target.hidden || card?.hidden || group?.hidden) clear();
      if (card) window.rkMarketing?.signal('products');
      window.requestAnimationFrame(() => {
        target.scrollIntoView({block: 'start', behavior: 'instant'});
      });
    }
    for (const button of buttons) button.addEventListener('click', () => { selected = button.dataset.certificationTopic; render(); });
    for (const button of document.querySelectorAll('[data-clear-certification-filters]')) button.addEventListener('click', () => { clear(); search.focus(); });
    search.addEventListener('input', render);
    window.addEventListener('hashchange', () => revealHash());
    for (const link of document.querySelectorAll('a[href^="#"]')) link.addEventListener('click', () => revealHash(link.getAttribute('href')));
    controls.dataset.ready = 'true'; controls.hidden = false;
    render(); revealHash();
    return true;
  }
  return {topics, courseTopics, courseKeywords, normalize, matches, start};
});
