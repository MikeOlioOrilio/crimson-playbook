'use strict';

// Product identity and destinations come from the generated catalog. Descriptions,
// lesson summaries, and the rest of each page remain editorial HTML.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const registry = require('../product-registry.js');
const catalogHash = createHash('sha256').update(JSON.stringify({schemaVersion: registry.schemaVersion, products: registry.products})).digest('hex');
if (catalogHash !== registry.sourceHash) throw new Error('Product registry integrity check failed. Regenerate from the canonical learner catalog.');
const pageNames = ['index.html', 'business.html', 'individuals.html', 'certifications.html', 'documents.html', 'software.html', 'privacy.html'];
const groupNames = ['For businesses', 'For individuals', 'Certifications'];
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const certificates = () => registry.listProducts({kind: 'certification'}).sort((a, b) => a.cardOrder - b.cardOrder);
const learnerHref = product => new URL(product.path, 'https://learn.realknowledgeonline.com').href;

function navigationHtml() {
  const entries = registry.products.flatMap(product => (product.navigation ?? []).map(item => ({...item, productId: product.id})));
  for (const entry of entries) {
    if (!groupNames.includes(entry.group) || !Number.isSafeInteger(entry.order) || !entry.label || !entry.href) throw new Error('Incomplete product navigation: ' + entry.productId);
  }
  return groupNames.map(group => {
    const links = entries.filter(item => item.group === group).sort((a, b) => a.order - b.order);
    if (new Set(links.map(item => item.order)).size !== links.length) throw new Error('Duplicate product navigation order: ' + group);
    return '          <div class="product-group">\n            <p>' + escape(group) + '</p>\n' + links.map(item =>
      '            <a href="' + escape(item.href) + '">' + escape(item.label) + '</a>').join('\n') + '\n          </div>';
  }).join('\n');
}

function renderMenus(html) {
  let count = 0;
  const output = html.replace(/<details class="products">[\s\S]*?<\/details>/g, block => {
    count++;
    const prefix = block.slice(0, block.indexOf('<div class="product-links">'));
    if (!prefix || prefix === block) throw new Error('Products menu is missing its link container.');
    return prefix + '<div class="product-links">\n' + navigationHtml() + '\n        </div>\n      </details>';
  });
  if (count !== 2) throw new Error('Expected desktop and mobile Products menus; found ' + count + '.');
  return output;
}

function renderCertificationCards(html) {
  const articles = new Map();
  for (const match of html.matchAll(/<article class="certification-choice"[^>]*>[\s\S]*?<\/article>/g)) {
    const id = match[0].match(/data-product-id="([^"]+)"/)?.[1] ?? match[0].match(/data-certification-course="([^"]+)"/)?.[1];
    if (!id || articles.has(id)) throw new Error('Missing or duplicate certification editorial card: ' + id);
    articles.set(id, match[0]);
  }
  const expected = certificates();
  if (articles.size !== expected.length || [...articles.keys()].some(id => !expected.some(product => product.id === id))) throw new Error('Certification editorial cards must match the product catalog.');
  for (const product of expected) {
    let card = articles.get(product.id);
    if (!card || !product.publicAnchor || !product.publicTitleId || !product.actionLabel || !Number.isSafeInteger(product.cardOrder)) throw new Error('Add reviewed public card content and metadata for ' + product.id + '.');
    card = card.replace(/^<article[^>]*>/, '<article class="certification-choice" id="' + escape(product.publicAnchor) + '" aria-labelledby="' + escape(product.publicTitleId) + '" data-product-id="' + escape(product.id) + '">')
      .replace(/<h3[^>]*>[\s\S]*?<\/h3>/, '<h3 id="' + escape(product.publicTitleId) + '">' + escape(product.name) + '</h3>')
      .replace(/<a class="button secondary"[^>]*>[\s\S]*?<\/a>/, '<a class="button secondary" href="' + escape(learnerHref(product)) + '">' + escape(product.actionLabel) + '</a>')
      .replace(/data-certification-course="[^"]+"/, 'data-certification-course="' + escape(product.id) + '"');
    articles.set(product.id, card);
  }
  let groupCount = 0;
  const output = html.replace(/<section class="certification-focus-group" id="(individual|professional)-focus"[^>]*>[\s\S]*?<\/section>/g, (section, focus) => {
    groupCount++;
    const first = section.indexOf('<article class="certification-choice"');
    if (first < 0) throw new Error('Missing certification cards for ' + focus + '.');
    return section.slice(0, first) + expected.filter(product => product.focus === focus).map(product => articles.get(product.id)).join('\n        ') + '\n      </section>';
  });
  if (groupCount !== 2) throw new Error('Expected Individual and Professional certification groups.');
  return output;
}

function renderPageHtml(html, name) {
  let result = renderMenus(html);
  if (!result.includes('src="product-registry.js')) result = result.replace('<script src="navigation.js"', '<script src="product-registry.js?v=products-20261130" defer></script>\n  <script src="navigation.js"');
  if (name === 'certifications.html') result = renderCertificationCards(result);
  return result;
}

function syncPublicPages(root, {check = false} = {}) {
  const changed = [];
  for (const name of pageNames) {
    const file = path.join(root, name), previous = fs.readFileSync(file, 'utf8');
    const rendered = renderPageHtml(previous, name);
    if (rendered === previous) continue;
    changed.push(name);
    if (!check) fs.writeFileSync(file, rendered);
  }
  if (check && changed.length) throw new Error('Generated product navigation/cards are stale in ' + changed.join(', ') + '. Run node scripts/product-ui.cjs.');
  return changed;
}

module.exports = {navigationHtml, renderPageHtml, syncPublicPages, pageNames};
if (require.main === module) {
  const changed = syncPublicPages(path.resolve(__dirname, '..'), {check: process.argv.includes('--check')});
  console.log('Product navigation and certification cards verified across ' + pageNames.length + ' pages; ' + changed.length + ' regenerated.');
}
