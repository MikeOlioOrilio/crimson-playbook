'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const registry = require('../product-registry.js');
const {pageNames, renderPageHtml, syncPublicPages} = require('./product-ui.cjs');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const editorial = html => [...html.matchAll(/<article class="certification-choice"[^>]*>([\s\S]*?)<\/article>/g)].map(match => match[1].replace(/<h3[^>]*>[\s\S]*?<\/h3>/, '').replace(/<a class="button secondary"[^>]*>[\s\S]*?<\/a>/, '').replace(/data-certification-course="[^"]+"/, 'data-certification-course="catalog"'));

test('all public desktop/mobile product menus and certification cards are current', () => {
  assert.deepEqual(syncPublicPages(root, {check: true}), []);
  for (const name of pageNames) {
    const html = read(name);
    assert.equal(renderPageHtml(html, name), html, name);
    assert.equal([...html.matchAll(/<details class="products">/g)].length, 2);
    for (const product of registry.products) for (const item of product.navigation ?? []) {
      const href = item.href.replaceAll('&', '&amp;'), label = item.label.replaceAll('&', '&amp;');
      assert.equal(html.split('<a href="' + href + '">' + label + '</a>').length - 1, 2, product.id + ' in ' + name);
      const destination = new URL(item.href, 'https://realknowledgeonline.com/');
      if (destination.origin === 'https://realknowledgeonline.com') {
        const target = read(destination.pathname.slice(1) || 'index.html');
        if (destination.hash) assert(target.includes('id="' + destination.hash.slice(1) + '"'), item.href);
      }
    }
  }
});

test('rendering corrects stale certificate identities and routes without changing editorial learning copy', () => {
  const original = read('certifications.html');
  const modified = original.replace('<h3 id="general-title">General Use AI Certification</h3>', '<h3 id="general-title">Outdated title</h3>')
    .replace('href="https://learn.realknowledgeonline.com/certification/">View General Use AI', 'href="https://fixture.invalid/old">Old action');
  const result = renderPageHtml(modified, 'certifications.html');
  assert.equal(result, original); assert.deepEqual(editorial(result), editorial(original));
  assert.throws(() => renderPageHtml(original.replace(/<article class="certification-choice"[^>]*>[\s\S]*?<\/article>/, ''), 'certifications.html'), /editorial cards must match/);
  const auditSource = read('certification-review-dates.js');
  assert(auditSource.includes("listProducts({kind:'certification'})"));
  assert(original.indexOf('src="product-registry.js') < original.indexOf('src="certification-review-dates.js'));
});

test('build rejects altered catalog metadata and keeps its browser asset revalidated', () => {
  const source = fs.readFileSync(__filename.replace('product-ui.test.cjs', 'product-ui.cjs'), 'utf8');
  const changed = {...registry, sourceHash: '0'.repeat(64)};
  assert.throws(() => vm.runInNewContext(source, {require: name => name === '../product-registry.js' ? changed : require(name)}), /registry integrity check failed/);
  const headers = JSON.parse(read('firebase.json')).hosting.headers;
  assert(headers.some(entry => entry.source.includes('product-registry') && entry.headers.some(header => header.key === 'Cache-Control' && header.value === 'no-cache')));
  assert(read('scripts/build-hosting.cjs').includes("'product-registry.js'"));
});
