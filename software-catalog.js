'use strict';

(() => {
  const apiOrigin = 'https://learn.realknowledgeonline.com';
  const firstParty = new Set([apiOrigin, 'https://realknowledgeonline.com', 'https://www.realknowledgeonline.com']);
  const fileOrigins = new Set([...firstParty, 'https://storage.googleapis.com', 'https://firebasestorage.googleapis.com']);
  const currency = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
  const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  function trustedUrl(source, allowed) {
    if (typeof source !== 'string' || !source.trim()) return '';
    try {
      const url = new URL(source, apiOrigin);
      return allowed.has(url.origin) && !url.username && !url.password ? url.href : '';
    } catch {
      return '';
    }
  }

  function normalizeItem(item) {
    if (!item || typeof item.id !== 'string' || item.id.length > 100 || !idPattern.test(item.id) ||
        typeof item.name !== 'string' || !item.name.trim() || typeof item.maker !== 'string' || !item.maker.trim() ||
        typeof item.category !== 'string' || !item.category.trim() ||
        !Number.isSafeInteger(item.priceCents) || item.priceCents < 0) return null;
    const readable = value => typeof value === 'string' ? value.trim() : '';
    const description = readable(item.description);
    const firstParagraph = description.split(/\n\s*\n/, 1)[0];
    const summary = readable(item.summary) || (firstParagraph.length > 155 ? firstParagraph.slice(0, 152).trimEnd() + '…' : firstParagraph);
    const screenshots = (Array.isArray(item.screenshots) ? item.screenshots : []).slice(0,3).flatMap((entry,index) => {
      const url = trustedUrl(entry?.url, fileOrigins);
      if (!url) return [];
      return [{url, alt: readable(entry.alt) || item.name + ' screenshot ' + (index + 1)}];
    });
    return {
      id:item.id, name:item.name.trim(), maker:item.maker.trim(), category:item.category.trim(), description, summary, screenshots,
      priceCents:item.priceCents, free:item.free === true && item.priceCents === 0,
      version:readable(item.version), platform:readable(item.platform),
      downloadUrl:trustedUrl(item.downloadUrl,fileOrigins), checkoutUrl:trustedUrl(item.checkoutUrl,firstParty),
      downloadName:readable(item.downloadName),
      downloadBytes:Number.isSafeInteger(item.downloadBytes) && item.downloadBytes > 0 ? item.downloadBytes : 0,
      sha256:typeof item.sha256 === 'string' && /^[a-f0-9]{64}$/i.test(item.sha256) ? item.sha256.toLowerCase() : '',
    };
  }

  function actionFor(item, enabled) {
    if (item.free) return item.downloadUrl ?
      {label:'Download free',url:item.downloadUrl} : {label:'Download unavailable',url:''};
    if (item.priceCents > 0 && enabled === true && item.checkoutUrl) return {label:'Purchase',url:item.checkoutUrl};
    return {label:'Purchasing unavailable',url:''};
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = {normalizeItem, actionFor};
    return;
  }

  const get = id => document.getElementById(id);
  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }
  function link(label, url, className) {
    const anchor = node('a', label, className);
    anchor.href = url;
    return anchor;
  }
  function screenshot(item, preview = false) {
    const img = node('img');
    img.src = item.url;
    img.alt = preview ? '' : item.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  }
  function priceLabel(item) {
    return item.free ? 'Free' : item.priceCents > 0 ? currency.format(item.priceCents / 100) : 'Unavailable';
  }
  const pocketFerryHash = '60508650f26604e42e42070537e6c0a31cff9a4bc3a4806be9ec89c9bff89fb0';
  const trialUrl = apiOrigin + '/api/software-catalog?action=trial-download&id=pocket-ferry';
  const hasTrial = item => item.id === 'pocket-ferry' && item.priceCents > 0;
  const installerGuidance = 'Signed by Real Knowledge LLC. To verify, right-click the installer and open Properties → Digital Signatures → Details. Don’t run it if SmartScreen blocks it, the signature is missing or invalid, or the publisher isn’t Real Knowledge LLC.';
  const downloadSources = new Set(['youtube','linkedin','instagram','facebook','pinterest','tiktok','direct','search','referral']);

  function measureSoftware(item, stage) {
    try {
      window.rkMarketing?.software?.(stage, item.id, item.version);
    } catch { /* A blocked visit helper must never interrupt the storefront. */ }
  }

  function installerLink(anchor, item) {
    // Only the two first-party redirects accept attribution. Never rewrite a
    // signed storage URL or put a visit identifier in a shareable link.
    const base = anchor.href;
    const expected = hasTrial(item) ? trialUrl : apiOrigin + '/api/software-catalog?action=download&id=kinfolio';
    function refreshSource() {
      if (base !== expected) return;
      let source;
      try { source = window.rkMarketing?.softwareSource?.(); } catch {}
      anchor.href = downloadSources.has(source) ? base + '&src=' + source : base;
    }
    function activate(event) {
      if (event?.defaultPrevented) return;
      refreshSource();
      measureSoftware(item, 'download');
    }
    refreshSource();
    anchor.addEventListener('click', activate);
    anchor.addEventListener('auxclick', event => { if (event.button === 1) activate(event); });
    anchor.addEventListener('contextmenu', refreshSource);
  }

  function categoryLabel(item) {
    return node('span', item.category, 'software-category-label');
  }

  const guideId = 'kinfolio-tutorial';
  const guidePath = 'assets/kinfolio/how-to-use-kinfolio';
  const hasGuide = item => item.id === 'kinfolio' && item.free;
  const showsRequests = item => hasGuide(item) && item.version === '1.29';
  const showsCleanup = item => hasGuide(item) && ['1.28','1.29'].includes(item.version);
  const verifiedReleases = [
    {version:'1.29', name:'Kinfolio-1.29-Setup-x64.exe', sha256:'3d77e2d391232f922bc7566d33514376a38588723306ec26b53801051e441daa',
      checksum:'assets/kinfolio/Kinfolio-1.29-Setup-x64.exe.sha256.txt', components:'assets/kinfolio/Kinfolio-1.29-Components.txt'},
    {version:'1.28', name:'Kinfolio-1.28-Setup-x64.exe', sha256:'27a783cf0668007348d4910869e1487e72f084d1d43284a3b2c8dbb1b7b33bde',
      checksum:'assets/kinfolio/Kinfolio-1.28-Setup-x64.exe.sha256.txt', components:'assets/kinfolio/Kinfolio-1.28-Components.txt'},
    {version:'1.22', name:'Kinfolio-1.22-Setup-x64.exe', sha256:'4dc4fce36706f366081be45d094633aa38babd7cd1d05a0e7e267a0462e51f16',
      checksum:'assets/kinfolio/Kinfolio-1.22-Setup-x64.exe.sha256.txt', components:'assets/kinfolio/Kinfolio-1.22-Components.txt'}
  ];
  function requestPreview() {
    const section = node('section', '', 'kinfolio-requests');
    section.id = 'kinfolio-requests';
    section.setAttribute('aria-labelledby','kinfolio-requests-title');
    const heading = node('h2','New in Kinfolio 1.29');
    heading.id = 'kinfolio-requests-title';
    const steps = node('details','','kinfolio-help');
    steps.append(node('summary','How to request photos and videos'),
      node('p','Use Kinfolio 1.29 on both PCs for video requests. Open Sharing account & inbox from the three-dot menu and confirm your connection. Go to Friends & media → Requests → Request photos & videos.'),
      node('p','Choose photos, videos or both. Set limits of up to 60 files and 1,000 MB total, including previews. Requests last up to seven days. Asking doesn’t reserve any allowance.'),
      node('p','Tell your friend to click Refresh in Requests. They choose what to share from their library and check the total with Prepare copies. Compatible MP4, MOV or M4V clips can be up to 15 minutes and 512 MiB each, within your remaining limit.'),
      node('p','Completed uploads count against your allowance even if you decline them later. Your friend pays nothing to reply. Older photo requests stay photo-only.'));
    section.append(heading, node('p','Want the video of Grandma blowing out her candles, too? With Family or Family Plus, ask a friend for photos, videos or both. You cover the reply with your sharing allowance. Your friend can use the free app.'), steps);
    return section;
  }
  function cleanupPreview(item) {
    const section = node('section', '', 'kinfolio-cleanup');
    section.id = 'kinfolio-cleanup';
    section.setAttribute('aria-labelledby','kinfolio-cleanup-title');
    const heading = node('h2',showsRequests(item) ? 'Find duplicates and compare photos' : 'New in Kinfolio 1.28');
    heading.id = 'kinfolio-cleanup-title';
    const shots = node('div', '', 'kinfolio-comparisons');
    for (const [title, url, alt] of [
      ['Find Duplicates','assets/kinfolio/Kinfolio-1.28-find-duplicates.png',
        'Two identical photos from different folders with a suggested copy to keep and an option to move the other to Recovery.'],
      ['Photo cleanup','assets/kinfolio/Kinfolio-1.28-photo-cleanup.png',
        'A sharper shot of a sailboat beside a softer shot flagged for possible blur, with a Save pick button under each.']
    ]) {
      const open = link('',url,'software-screenshot-link');
      open.setAttribute('aria-label','Enlarge the ' + title + ' screenshot');
      open.append(screenshot({url,alt}),node('span', title + ' ↗'));
      shots.append(open);
    }
    const tips = node('details','','kinfolio-help');
    tips.append(node('summary','How to review copies and keep your favorites'),
      node('p','Back up your files first. Open Find Duplicates and choose your scanned library or specific folders. Start with 25 groups per batch or change the batch size as you go. When a protected exact copy has extra names or a place, use Combine labels to review what can be added to the copy you keep.'),
      node('p','Review moves before confirming. Kinfolio puts extra copies in a Kinfolio Recovery subfolder beside the originals. You can undo the last move or restore individual copies. Moving files does not free space. Permanent deletion is a separate step in Recovery and cannot be undone.'),
      node('p','For similar shots, choose Photo cleanup on the Scan tab in Find Duplicates. Compare the suggestions, choose Save pick and use Export picks to copy your favorites into a new folder. Export your picks before starting a new cleanup search.'));
    section.append(heading, shots, tips);
    return section;
  }
  const chapters = [
    [0, 'Getting started'],
    [8, 'Scan photos and videos'],
    [30, 'Name a group'],
    [39, 'Drag and merge'],
    [47, 'Auto Match Groups'],
    [55, 'Find a person'],
    [63, 'With people'],
    [72, 'Export copies'],
    [81, 'Tag Originals'],
    [91, 'Send to Phone'],
    [118, 'Receive from Phone'],
    [135, 'Review recent imports']
  ];

  function kinfolioGuide() {
    const section = node('section', '', 'kinfolio-guide');
    section.id = guideId;
    section.setAttribute('aria-label', 'How to use Kinfolio');
    const player = node('video');
    player.controls = true;
    player.playsInline = true;
    player.preload = 'none';
    player.setAttribute('aria-label', 'How to use Kinfolio for Windows');
    player.width = 1600;
    player.height = 900;
    player.poster = guidePath + '.jpg';
    player.src = guidePath + '.mp4';
    const track = node('track');
    track.kind = 'captions';
    track.srclang = 'en';
    track.label = 'English';
    track.src = guidePath + '.en.vtt';
    player.append(track);
    const frame = node('div', '', 'kinfolio-player');
    const play = node('button', '', 'kinfolio-play');
    play.type = 'button';
    play.setAttribute('aria-label', 'Play the Kinfolio tutorial');
    frame.append(player, play);
    const list = node('ol');
    function start(seconds) {
      if (seconds !== undefined) player.currentTime = seconds;
      player.focus({preventScroll:true});
      player.scrollIntoView({block:'nearest'});
      player.play().catch(() => {
        // Native controls and a direct link remain available if playback is blocked.
        if (player.paused) play.hidden = false;
      });
    }
    play.addEventListener('click', () => start());
    player.addEventListener('play', () => { play.hidden = true; });
    player.addEventListener('ended', () => { play.hidden = false; });
    const buttons = chapters.map(([seconds,title]) => {
      const entry = node('li'), button = node('button');
      button.type = 'button';
      button.append(node('span', Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0')), title);
      button.addEventListener('click', () => start(seconds));
      entry.append(button);
      list.append(entry);
      return button;
    });
    let active = -1;
    player.addEventListener('timeupdate', () => {
      const index = chapters.findLastIndex(([time]) => player.currentTime >= time);
      if (index === active) return;
      buttons[active]?.removeAttribute('aria-current');
      buttons[index]?.setAttribute('aria-current', 'true');
      active = index;
    });
    const menu = node('details', '', 'kinfolio-chapters');
    menu.append(node('summary', 'Jump to a chapter'), list);
    const links = node('div', '', 'kinfolio-video-links');
    links.append(link('Open video in full size', guidePath + '.mp4'), link('Read transcript', guidePath + '.txt'));
    section.append(frame, menu, links);
    return section;
  }

  const status = get('software-status');
  const retry = get('software-retry');
  const catalog = get('software-catalog');
  const items = get('software-items');
  const categories = get('software-category');
  const categoryFilter = get('software-filter');
  const intro = get('software-intro');
  const detail = get('software-detail');
  const requestedId = new URLSearchParams(location.search).get('id');

  function announce(message, loading = false) {
    status.textContent = message;
    status.hidden = !message;
    status.dataset.rkLoading = String(loading);
  }
  function card(item) {
    const card = node('li', '', 'software-card');
    const anchor = link('', 'software.html?id=' + encodeURIComponent(item.id), 'software-card-link');
    const offer = hasTrial(item) ? 'Free trial · ' + priceLabel(item) + ' once' : priceLabel(item);
    anchor.setAttribute('aria-label', item.name + ' · ' + item.maker + ' · ' + offer);
    if (item.screenshots.length) {
      const media = node('div', '', 'software-card-media');
      media.append(screenshot(item.screenshots[0], true));
      anchor.append(media);
    }
    const content = node('div', '', 'software-card-content');
    content.append(categoryLabel(item), node('h2', item.name), node('p', item.maker, 'software-maker'));
    if (item.summary) content.append(node('p', item.summary, 'software-card-summary'));
    const bottom = node('div', '', 'software-card-bottom');
    bottom.append(node('strong', offer, 'software-price'), node('span','View details →','software-card-details'));
    content.append(bottom);
    anchor.append(content);
    card.append(anchor);
    if (hasGuide(item)) {
      card.append(link('Watch how to use Kinfolio', anchor.href + '#' + guideId, 'kinfolio-card-guide'));
    }
    return card;
  }
  function renderCatalog(list) {
    if (!list.length) {
      announce('No software is currently listed.');
      return;
    }
    const options = [...new Set(list.map(item => item.category))].sort((a,b) => a.localeCompare(b));
    const all = node('option', 'All categories');
    all.value = '';
    categories.replaceChildren(all, ...options.map(category => {
      const option = node('option', category);
      option.value = category;
      return option;
    }));
    categoryFilter.hidden = options.length < 2;
    function update() {
      const visible = categories.value ? list.filter(item => item.category === categories.value) : list;
      items.replaceChildren(...visible.map(card));
    }
    categories.onchange = update;
    update();
    catalog.hidden = false;
    announce('');
  }
  function hotspotGuide() {
    const guide = node('section', '', 'pocket-ferry-hotspot');
    guide.id = 'pocket-ferry-hotspot';
    guide.setAttribute('aria-labelledby', 'hotspot-title');
    const title = node('h2', 'Use your phone’s hotspot');
    title.id = 'hotspot-title';
    const steps = node('ol');
    steps.append(
      node('li','Turn on Personal Hotspot on your iPhone or Mobile Hotspot on Android. Use a strong password and connect only your PC to that network.'),
      node('li','In Pocket Ferry, click Try again if the old code expired. Refresh the list beside Computer network, choose Wi-Fi and create a new QR code.'),
      node('li','Scan the code with the phone providing the hotspot. Open the link within 60 seconds and approve on the PC only if the six digits match.')
    );
    guide.append(title,
      node('p','Away from home? Work and guest Wi-Fi can block connections between devices. Where permitted, try your own cellular hotspot.'),
      steps,
      node('p','Some hotspots block local connections too. Pocket Ferry still transfers files without encryption. Cloud files and background apps may use cellular data.','hotspot-note'));
    return guide;
  }
  function renderDetail(item, enabled) {
    intro.hidden = true;
    document.title = item.name + ' | Software | Real Knowledge LLC';
    const meta = document.querySelector('meta[name="description"]');
    if (meta && item.summary) meta.content = item.summary;
    const back = link('← All software','software.html','text-link software-back');
    const heading = node('header', '', 'software-item-header');
    heading.append(categoryLabel(item), node('h1', item.name), node('p', item.maker, 'software-maker'));
    if (item.summary && item.description && !item.description.startsWith(item.summary.replace(/…$/, ''))) {
      heading.append(node('p', item.summary, 'software-lead'));
    }
    const trial = hasTrial(item);
    const showHotspot = trial && item.version === '1.2';
    if (showHotspot) {
      const jumps = node('div', '', 'pocket-ferry-jumps');
      jumps.append(link('How to use a hotspot ↓','#pocket-ferry-hotspot','text-link software-gallery-jump'));
      if (item.screenshots.length) jumps.append(link('View screenshots ↓','#software-screenshots','text-link software-gallery-jump'));
      heading.append(jumps);
    } else if (hasGuide(item)) {
      const jumps = node('div', '', 'kinfolio-jumps');
      if (showsRequests(item)) jumps.append(link('What’s new in 1.29 ↓', '#kinfolio-requests', 'text-link software-gallery-jump'));
      else if (showsCleanup(item)) jumps.append(link('What’s new in 1.28 ↓', '#kinfolio-cleanup', 'text-link software-gallery-jump'));
      jumps.append(link('Watch how to use Kinfolio · 2:28', '#' + guideId, 'text-link software-gallery-jump'));
      if (item.screenshots.length) jumps.append(link('View screenshots ↓', '#software-screenshots', 'text-link software-gallery-jump'));
      heading.append(jumps);
    } else if (item.screenshots.length) {
      heading.append(link('View screenshots ↓', '#software-screenshots', 'text-link software-gallery-jump'));
    }
    const body = node('div', '', 'software-item-body');
    const description = node('div', '', 'software-description');
    if (hasGuide(item)) description.append(kinfolioGuide());
    if (showsRequests(item)) description.append(requestPreview());
    if (showsCleanup(item)) description.append(cleanupPreview(item));
    if (item.description || item.summary) {
      for (const paragraph of (item.description || item.summary).split(/\n\s*\n/)) {
        if (paragraph.trim()) description.append(node('p',paragraph.trim()));
      }
    }
    if (trial) {
      description.append(node('p','You can send or receive multiple files in one session. A session counts when the first file transfers successfully, including when you open a full-size original on your phone. Thumbnails and failed attempts don’t count.'));
      if (showHotspot) description.append(hotspotGuide());
    }
    const aside = node('aside', '', trial ? 'software-release pocket-ferry-release' : 'software-release');
    aside.setAttribute('aria-label', 'Price and download');
    const data = node('dl', '', 'software-release-data');
    const facts = [['Version',item.version],['Platform',item.platform]];
    for (const [label,value] of facts) {
      if (value) data.append(node('dt',label),node('dd',value));
    }
    if (data.childNodes.length) aside.append(data);
    if (trial) {
      const download = link('Download free trial', trialUrl, 'button primary');
      download.download = '';
      installerLink(download, item);
      aside.append(node('h2','3 free transfer sessions','software-price'), download,
        node('p','Use a trusted private network. Transfers are unencrypted.','software-file'),
        node('p',priceLabel(item) + ' once, plus applicable tax','pocket-ferry-price'));
    } else aside.append(node('p',priceLabel(item),'software-price'));
    const action = actionFor(item, enabled);
    if (action.url) {
      const button = trial ? link('Buy unlimited sessions',action.url,'button secondary') :
        link(action.label,action.url,'button primary');
      if (!item.free) button.addEventListener('click', () => window.rkMarketing?.signal?.('clicks'));
      else if (item.id === 'kinfolio') installerLink(button, item);
      aside.append(button);
    }
    else aside.append(node('p',action.label,'software-unavailable'));
    if (trial) {
      aside.append(node('p','Sign in to Real Knowledge only to buy or restore Pocket Ferry.','software-file'),
        link('Restore purchase',apiOrigin+'/software/?id=pocket-ferry&access=purchase','text-link software-owned-link'),
        node('p',installerGuidance,'software-file pocket-ferry-installer'));
    } else if (item.priceCents > 0) {
      aside.append(node('p','Already purchased or received access?', 'software-file'),
        link('Sign in to download',apiOrigin+'/software/?id='+encodeURIComponent(item.id),'text-link software-owned-link'));
    }
    const showInstaller = (item.free && action.url) ||
      (trial && ['1.1','1.2'].includes(item.version) && item.downloadName === 'PocketFerry-' + item.version + '-Setup-x64.exe');
    if (showInstaller && item.downloadName) {
      const size = item.downloadBytes ? ' · ' + new Intl.NumberFormat('en-US',{maximumFractionDigits:1}).format(item.downloadBytes / (1024*1024)) + ' MiB' : '';
      aside.append(node('p',item.downloadName+size,'software-file'));
    }
    if (showInstaller && item.sha256) {
      const verify = node('details','','software-checksum');
      verify.append(node('summary',trial ? 'SHA-256 checksum' : 'Download checksum'),node('code',item.sha256));
      if (showHotspot && item.sha256 === pocketFerryHash) {
        verify.append(link('Checksum file', 'assets/pocket-ferry/' + item.downloadName + '.sha256.txt', 'text-link'));
      }
      const release = hasGuide(item) && verifiedReleases.find(r => item.version === r.version &&
        item.downloadName === r.name && item.sha256.toLowerCase() === r.sha256);
      if (release) {
        const files = node('div', '', 'kinfolio-policies');
        files.append(link('Checksum file', release.checksum, 'text-link'),
          link('Components and licenses', release.components, 'text-link'));
        verify.append(files);
      }
      aside.append(verify);
    }
    if (item.id === 'kinfolio' && item.free) {
      const plans = node('section', '', 'kinfolio-plans');
      plans.setAttribute('aria-labelledby', 'kinfolio-plans-title');
      const title = node('h2', 'Sharing with friends');
      title.id = 'kinfolio-plans-title';
      plans.append(title, node('p', showsRequests(item) ?
        'Receiving files and replying to sponsored requests are free. Choose a plan to send your own files or cover a friend’s reply. Online accounts are for adults 18 and older.' :
        'Looking for Grandma’s reunion photos? With Family or Family Plus, ask a connected friend and cover their reply with your allowance. They can choose photos and send them to you for free. Receiving files is free. Online accounts are for adults 18 and older.'));
      const rates = node('dl');
      for (const [name, price, allowance] of [
        ['Family', '$29.99 / year', '5 GB and 1,000 file deliveries per month'],
        ['Family Plus', '$49.99 / year', '20 GB and 3,000 file deliveries per month'],
        ['Extra pack', '$7.99 once', '10 GB and 2,000 extra file deliveries for active subscribers']
      ]) {
        const term = node('dt', name);
        term.append(node('span', price));
        rates.append(term, node('dd', allowance));
      }
      plans.append(rates, node('p', 'Prices are in US dollars plus applicable taxes. Plans renew automatically each year. Cancel in the app before renewal to keep access through your paid term. Unused monthly allowances reset. Extra packs carry over and require an active paid plan.'));
      if (showsRequests(item)) plans.append(node('p','If your account shows Family · Complimentary, you have the Family monthly allowance at no charge. Use Refresh balance to check for an end date. This access never turns into a paid subscription.'));
      description.append(plans);
      const help = node('details', '', 'kinfolio-help');
      help.append(node('summary', 'Getting started with sharing'),
        node('p','Open Sharing account & inbox from the three-dot menu. Sign in, open Friends & media and confirm your connection. To send your own photos or videos, select them under a named person or With people, then choose Share with Friends.'),
        ...(showsRequests(item) ? [link('How to request photos and videos ↑','#kinfolio-requests','text-link')] : [
        node('p','To request photos, both people need Kinfolio 1.22 or later. Open Friends & media → Requests → Request photos. Write a private note and set limits of up to 60 photos and 1,000 MB total. Tell your friend to click Refresh in Requests. Requests expire after seven days.'),
        node('p','To reply for free, click Choose photos in the request. Pick a name in your library, select the photos and review them before sending. Completed uploads and previews use the requester’s allowance, even if later declined. This version supports photo requests only.')]),
        node('p','Recipients can review, save or decline each item. Unclaimed deliveries expire after seven days. Keep your originals. For help, email info@realknowledgeonline.com.'));
      description.append(help);
      const policies = node('div', '', 'kinfolio-policies');
      for (const [label, url] of [
        ['Privacy', 'kinfolio-privacy.html'], ['Terms', 'kinfolio-terms.html'],
        ['Privacidad', 'kinfolio-privacy.html#es'], ['Condiciones', 'kinfolio-terms.html#es']
      ]) {
        const a = link(label, url, 'text-link');
        if (url.endsWith('#es')) a.lang = 'es';
        policies.append(a);
      }
      if (showsCleanup(item)) {
        aside.append(node('p','Updating Kinfolio? Finish any scans or transfers and close the app. Run Setup under the same Windows account to keep your library and labels.','software-file'));
      }
      aside.append(node('p', installerGuidance, 'software-file'), policies);
    }
    body.append(description, aside);
    detail.append(back, heading, body);
    if (item.screenshots.length) {
      const gallery = node('section','','software-gallery');
      gallery.setAttribute('aria-labelledby','software-screenshots');
      const title = node('h2','Screenshots');
      title.id = 'software-screenshots';
      title.tabIndex = -1;
      const grid = node('ul','','software-gallery-grid');
      for (const shot of item.screenshots) {
        const li = node('li');
        const open = link('',shot.url,'software-screenshot-link');
        open.setAttribute('aria-label', 'View screenshot: ' + shot.alt);
        open.append(screenshot(shot));
        li.append(open);
        grid.append(li);
      }
      gallery.append(title,grid);
      if (item.id === 'kinfolio' && item.free) {
        gallery.append(node('p','These library screenshots and the tutorial show Kinfolio 1.21 with AI-generated sample photos.', 'software-file'));
        if (showsCleanup(item)) gallery.append(link('View the 1.28 cleanup screenshots ↑','#kinfolio-cleanup','text-link software-gallery-jump'));
      }
      detail.append(gallery);
    }
    detail.hidden = false;
    try { window.rkMarketing?.signal?.('products'); } catch {}
    if (trial || (item.id === 'kinfolio' && item.free)) {
      const view = () => measureSoftware(item, 'view');
      if (document.prerendering) document.addEventListener('prerenderingchange', view, {once:true});
      else view();
    }
    announce('');
    // The target only exists after the async catalog response.
    if (hasGuide(item) && (location.hash === '#' + guideId ||
        (showsRequests(item) && location.hash === '#kinfolio-requests') ||
        location.hash === '#software-screenshots' || (showsCleanup(item) && location.hash === '#kinfolio-cleanup'))) {
      get(location.hash.slice(1))?.scrollIntoView({block:'start', behavior:'instant'});
    }
  }

  async function load() {
    status.hidden = false;
    retry.hidden = true;
    catalog.hidden = true;
    detail.hidden = true;
    intro.hidden = false;
    detail.replaceChildren();
    announce('Loading software…',true);
    try {
      const response = await fetch(apiOrigin+'/api/software-catalog',{
        headers:{Accept:'application/json'},signal:AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Catalog response unavailable');
      const payload = await response.json();
      if (!Array.isArray(payload.items)) throw new Error('Catalog unavailable');
      const list = payload.items.map(normalizeItem).filter(Boolean);
      if (requestedId === null) return renderCatalog(list);
      const item = list.find(entry => entry.id === requestedId);
      if (item) return renderDetail(item, payload.purchasingEnabled);
      announce('This program is not currently listed.');
      detail.append(link('← All software','software.html','text-link software-back'));
      detail.hidden = false;
    } catch {
      announce('The software catalog could not load. Please try again.');
      retry.hidden = false;
    }
  }
  retry.addEventListener('click', load);
  load();
})();
