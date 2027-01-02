'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const registry = require('../product-registry.js');
const filters = require('../certification-filters.js');
const {normalizeItem, actionFor} = require('../software-catalog.js');
const {pageNames, renderPageHtml, syncPublicPages} = require('./product-ui.cjs');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

test('The software page loads the Pocket Ferry 1.2 guide and the signed trial', () => {
  assert.ok(read('software.html').includes('software-catalog.js?v=pocket-ferry-12'));
  assert.ok(read('software.html').includes('software-catalog.css?v=pocket-ferry-12'));
  const catalog = read('software-catalog.js');
  assert.ok(catalog.includes('pocket-ferry-hotspot'));
  const installer = 'assets/pocket-ferry/PocketFerry-1.2-Setup-x64.exe';
  const hash = require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(root,installer))).digest('hex');
  assert.ok(catalog.includes(hash));
  assert.equal(read(installer+'.sha256.txt').trim(), hash+'  '+path.basename(installer));
});

test('Kinfolio request help and installer verification files match the release', () => {
  const catalog = read('software-catalog.js');
  assert.match(catalog, /Friends & media → Requests → Request photos/);
  assert.match(catalog, /Use Kinfolio 1\.29 on both PCs/);
  assert.match(catalog, /60 files and 1,000 MB total/);
  const sum = 'assets/kinfolio/Kinfolio-1.29-Setup-x64.exe.sha256.txt';
  const components = 'assets/kinfolio/Kinfolio-1.29-Components.txt';
  for (const file of [sum, components, 'assets/kinfolio/Kinfolio-1.28-find-duplicates.png',
      'assets/kinfolio/Kinfolio-1.28-photo-cleanup.png']) {
    assert.ok(catalog.includes(file));
    assert.ok(read('scripts/build-hosting.cjs').includes(file));
    assert.ok(fs.statSync(path.join(root, file)).size > 0);
  }
  const [hash, filename] = read(sum).trim().split(/\s+/);
  assert.match(hash, /^[a-f0-9]{64}$/);
  assert.equal(filename, 'Kinfolio-1.29-Setup-x64.exe');
  assert.ok(catalog.includes(hash));
  assert.ok(read(components).includes('Kinfolio 1.29'));
  const terms = read('kinfolio-terms.html'), privacy = read('kinfolio-privacy.html');
  assert.match(terms,/Sponsored photo and video requests[\s\S]*Solicitudes de fotos y videos patrocinadas/);
  assert.match(terms,/Complimentary Family[\s\S]*Family de cortesía/);
  assert.doesNotMatch(terms,/Videos require a separate transfer|Los videos requieren un envío aparte/);
  assert.match(privacy,/requested media types[\s\S]*tipos de archivo solicitados/);
  assert.match(privacy,/complimentary access records[\s\S]*registros de acceso de cortesía/);
  assert.ok(privacy.includes('Duplicate review and photo cleanup'));
  assert.ok(read('kinfolio-privacy.html').includes('Revisión de duplicados y limpieza de fotos'));
});

test('Kinfolio tutorial, transcript and timed English captions are included in public hosting', () => {
  const stem = 'assets/kinfolio/how-to-use-kinfolio';
  const build = read('scripts/build-hosting.cjs');
  const catalog = read('software-catalog.js');
  assert.ok(catalog.includes(stem));
  assert.ok(!catalog.includes('earlier version of Kinfolio'));
  for (const ext of ['mp4','jpg','en.vtt','txt']) {
    const file = stem + '.' + ext;
    assert.ok(build.includes("'" + file + "'"), file);
    assert.ok(fs.statSync(path.join(root, file)).size > 500, file);
  }
  const captions = read(stem + '.en.vtt').trim().split(/\r?\n\r?\n/);
  assert.equal(captions.shift(), 'WEBVTT');
  const transcript = read(stem + '.txt').replace(/\s+/g, ' ');
  assert.ok(captions.length > 0);
  let last = '00:00:00.000';
  for (const cue of captions) {
    const [timing, ...lines] = cue.split(/\r?\n/);
    const [start, end] = timing.split(' --> ');
    assert.ok(start >= last && end > start, timing);
    assert.ok(transcript.includes(lines.join(' ')), lines.join(' '));
    last = end;
  }
});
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

test('topic filters cover every certificate, overlap subjects and retain meaningful search terms', () => {
  const expected = registry.listProducts({kind: 'certification'}).map(product => product.id).sort();
  assert.deepEqual(Object.keys(filters.courseTopics).sort(), expected);
  for (const values of Object.values(filters.courseTopics)) {
    assert(values.length > 0); assert.equal(new Set(values).size, values.length);
    assert(values.every(value => value !== 'all' && Object.hasOwn(filters.topics, value)));
  }
  assert(filters.matches('managing-ai-certification', 'Managing a team', 'ai'));
  assert(filters.matches('managing-ai-certification', 'Managing a team', 'management'));
  assert(!filters.matches('personal-finance-certification', 'money', 'management'));
  assert(filters.matches('workplace-information-protection-certification', 'Protect information', 'security', ' PII   privacy '));
  assert(filters.matches('business-finance-certification', 'Financial oversight', 'management', 'ＭＢＡ quick ratio'));
  assert(!filters.matches('business-finance-certification', 'Financial oversight', 'management', 'introductory geometry'));
  assert(!filters.matches('business-finance-certification', 'Finance', 'unknown-topic'));
  assert(Object.keys(filters.courseKeywords).every(id => expected.includes(id)));
});

test('MBA cards disclose preparation without changing product identity, and filters progressively enhance the full catalog', () => {
  const html = read('certifications.html');
  for (const subject of ['finance', 'marketing', 'leadership', 'strategy', 'operations', 'data']) {
    const id = 'business-' + subject;
    const card = html.match(new RegExp('<article class="certification-choice" id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert(card, id); assert(card.includes('MBA KNOWLEDGE REFRESHER')); assert(card.includes('Refresh prior MBA or equivalent business knowledge'));
    assert(card.includes('<strong>Before starting:</strong> You should already be comfortable with'));
    assert(!/<article[^>]*\bhidden\b/.test(card), 'The complete catalog remains visible without JavaScript.');
  }
  assert(html.includes('These are advanced refreshers, not introductory courses.'));
  assert(html.includes('An MBA is not required'));
  assert(html.includes('do not award an MBA, university credit or a professional license'));
  assert(html.includes('id="certification-filters" aria-labelledby="certification-filter-title" hidden'));
  for (const topic of Object.keys(filters.topics)) assert(html.includes('data-certification-topic="' + topic + '"'));
  assert(read('scripts/build-hosting.cjs').includes("'certification-filters.js'"));
});

test('certifications lead into search and the Documents page connects both services in both menus', () => {
  const certifications = read('certifications.html');
  assert.match(certifications, /<p>Build practical business judgment[\s\S]*?<\/p>\s*<\/section>\s*<section class="wrap certification-filters"/);
  assert(certifications.indexOf('class="wrap certificate-verification"') > certifications.indexOf('id="certification-catalog"'));
  const documents = read('documents.html');
  assert(documents.includes('rel="canonical" href="https://realknowledgeonline.com/documents.html"'));
  assert(documents.includes('href="https://learn.realknowledgeonline.com/business/document-services/#documents"'));
  assert(documents.includes('src="company-document-pricing.js'));
  for (const product of ['employee-resources', 'private-certification']) {
    assert(documents.includes('href="https://learn.realknowledgeonline.com/business/register/?product=' + product + '"'));
  }
  for (const demo of ['employee-resources', 'certification']) {
    assert(documents.includes('href="https://learn.realknowledgeonline.com/examples/' + demo + '/"'));
  }
  for (const page of pageNames) {
    const html = read(page);
    const navOrder = /<a href="certifications\.html"(?: aria-current="page")?>Certifications<\/a>\s*<a href="documents\.html"(?: aria-current="page")?>Documents<\/a>\s*<a href="software\.html"(?: aria-current="page")?>Software<\/a>\s*<details class="products">/g;
    assert.equal([...html.matchAll(navOrder)].length, 2, page);
    assert.equal([...html.matchAll(/href="documents\.html" aria-current="page"/g)].length, page === 'documents.html' ? 2 : 0, page);
    assert.equal([...html.matchAll(/href="software\.html" aria-current="page"/g)].length, page === 'software.html' ? 2 : 0, page);
  }
  assert(read('scripts/build-hosting.cjs').includes("'documents.html'"));
});

test('business visitors can request a private document trial or explore either public example', () => {
  for (const page of ['index.html', 'business.html', 'documents.html']) {
    const content = read(page).split('<main id="main">')[1].split('</main>')[0];
    assert.equal(content.split('href="https://learn.realknowledgeonline.com/document-trial/"').length - 1, 1, page);
    for (const example of ['employee-resources', 'certification']) {
      assert(content.includes('href="https://learn.realknowledgeonline.com/examples/' + example + '/"'), page);
    }
  }
  assert(read('privacy.html').includes('id="document-trial"'));
});

test('public product pages defer purchasing to the learner site without a dated launch hold', () => {
  for (const page of pageNames) {
    assert.doesNotMatch(read(page), /launch-notice|Available December 16th|Purchases are currently unavailable/i, page);
  }
  const individuals = read('individuals.html');
  const invite = individuals.match(/<div class="phase-two-invite">([\s\S]*?)<\/div>/)?.[1];
  assert(invite.includes('<a class="button primary" href="https://learn.realknowledgeonline.com/training/phase-2/"'));
  assert(!invite.includes('disabled'));
});

test('software catalog preserves ordered screenshots, permits explicitly free downloads, and gates paid purchases on checkout availability', () => {
  const release = normalizeItem({
    id: 'photo-app', name: 'Photo App', maker: 'Real Knowledge LLC', category: 'Media organization',
    free: true, priceCents: 0, downloadUrl: '/api/software-download?id=photo-app',
    screenshots: [1,2,3,4].map(index => ({
      url:'https://learn.realknowledgeonline.com/shot-'+index+'.png', alt:'Shot '+index,
    })),
  });
  assert.deepEqual(release.screenshots.map(shot => shot.alt), ['Shot 1','Shot 2','Shot 3']);
  assert.deepEqual(actionFor(release,false),{
    label:'Download free',url:'https://learn.realknowledgeonline.com/api/software-download?id=photo-app',
  });
  const paid = normalizeItem({...release,priceCents:2500,checkoutUrl:'/software/?id=photo-app'});
  assert.equal(paid.free,false);
  assert.equal(actionFor(paid,false).url,'');
  assert.equal(actionFor(paid,true).url,'https://learn.realknowledgeonline.com/software/?id=photo-app');
  assert.equal(normalizeItem({...release,downloadUrl:'javascript:alert(1)'}).downloadUrl,'');
  assert.equal(normalizeItem({...release,checkoutUrl:'https://third-party.invalid/'}).checkoutUrl,'');
  for (const name of ['software.html','software-catalog.js','software-catalog.css']) {
    assert(read('scripts/build-hosting.cjs').includes("'" + name + "'"));
  }
});
