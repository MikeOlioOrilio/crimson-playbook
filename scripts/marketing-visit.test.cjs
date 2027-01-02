'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');
const read = file => readFileSync(join(__dirname,'..',file),'utf8');

test('Kinfolio 1.29 adds video requests without changing the free download or older releases',async()=>{
  const [sha256,downloadName]=read('assets/kinfolio/Kinfolio-1.29-Setup-x64.exe.sha256.txt').trim().split(/\s+/);
  const release={...kinfolio,version:'1.29',sha256,downloadName,downloadBytes:130241488};
  const events=[];
  const page=await browse(release,{software:(...args)=>events.push(args)});
  const copy=page.nodes.map(n=>n.textContent).join(' ');
  assert.equal(page.link('Download free').href,installer);
  page.link('Download free').events.click({});
  assert.deepEqual(events,[['view','kinfolio','1.29'],['download','kinfolio','1.29']]);
  assert.equal(page.link('Checksum file').href,'assets/kinfolio/'+downloadName+'.sha256.txt');
  assert.equal(page.link('Components and licenses').href,'assets/kinfolio/Kinfolio-1.29-Components.txt');
  assert.equal(page.link('What’s new in 1.29 ↓').href,'#kinfolio-requests');
  assert.ok(page.nodes.some(n=>n.id==='kinfolio-requests'));
  assert.ok(page.nodes.some(n=>n.id==='kinfolio-cleanup'));
  assert.ok(page.nodes.some(n=>n.id==='kinfolio-tutorial'));
  assert.match(copy,/Request photos & videos/);
  assert.match(copy,/60 files and 1,000 MB/);
  assert.match(copy,/15 minutes and 512 MiB/);
  assert.match(copy,/Family · Complimentary/);
  assert.doesNotMatch(copy,/Videos are excluded|supports photo requests only|New in Kinfolio 1\.28/);
  for(const alternate of [kinfolio,pocket,{...release,sha256:'0'.repeat(64)}]){
    const preview=await browse(alternate);
    assert.equal(preview.link('Checksum file'),undefined);
    if(alternate.version!=='1.29') assert.equal(preview.link('What’s new in 1.29 ↓'),undefined);
  }
});

test('only storefront pages request the shared first-party visit helper',()=>{
  for(const name of ['index','business','individuals','documents','software','certifications']) {
    const page = read(name+'.html');
    assert.equal((page.match(/marketing-visit\.js/g) || []).length,1);
    assert.match(page,/referrerpolicy="origin" src="https:\/\/learn\.realknowledgeonline\.com\/shared\/marketing-visit\.js\?v=[^"]+" data-rk-stage="(?:visits|products)"/);
  }
  for(const name of ['privacy','admin/index']) assert.doesNotMatch(read(name+'.html'),/marketing-visit\.js/);
});

test('the purchase funnel counts displayed products and live purchase clicks, excluding free downloads',async()=>{
  for(const [free,enabled] of [[false,true],[false,false],[true,true]]) {
    const hits=[],nodes=[];
    function node() {
      const value = {childNodes:[],events:{},dataset:{},setAttribute(){},replaceChildren(){},
        append(...items){this.childNodes.push(...items);},addEventListener(name, callback){this.events[name]=callback;}};
      nodes.push(value);
      return value;
    }
    const document={getElementById:node,createElement:node,querySelector:()=>null};
    const item={id:'kinfolio',name:'Kinfolio',maker:'Real Knowledge',category:'Photography',
      free,priceCents:free?0:1999,checkoutUrl:'https://learn.realknowledgeonline.com/software/?id=kinfolio',
      downloadUrl:'https://learn.realknowledgeonline.com/example'};
    vm.runInNewContext(read('software-catalog.js'),{document,location:{search:'?id=kinfolio'},URL,URLSearchParams,AbortSignal,
      fetch:async()=>({ok:true,json:async()=>({items:[item],purchasingEnabled:enabled})}),
      window:{rkMarketing:{signal:stage=>hits.push(stage)}}});
    await new Promise(resolve=>setImmediate(resolve));
    assert.deepEqual(hits,['products']);
    for (const link of nodes.filter(entry=>entry.href)) link.events.click?.();
    assert.deepEqual(hits,!free&&enabled?['products','clicks']:['products']);
  }
});

const api = 'https://learn.realknowledgeonline.com/api/software-catalog';
const installer = api+'?action=download&id=kinfolio';
const trial = api+'?action=trial-download&id=pocket-ferry';
const kinfolio = {id:'kinfolio',name:'Kinfolio',maker:'Real Knowledge',category:'Photos',
  version:'1.28',free:true,priceCents:0,downloadUrl:installer};
const pocket = {id:'pocket-ferry',name:'Pocket Ferry',maker:'Real Knowledge',category:'Transfers',
  version:'1.1',free:false,priceCents:499,checkoutUrl:'https://learn.realknowledgeonline.com/software/?id=pocket-ferry'};

async function browse(item,rkMarketing,{search='?id='+item.id,prerendering=false,enabled=true}={}) {
  const nodes=[],events={},ids={};
  function node() {
    const el = {childNodes:[],dataset:{},events:{},setAttribute(){},
      replaceChildren(...children){this.childNodes=children;},
      append(...children){this.childNodes.push(...children);},
      addEventListener(name,callback){this.events[name]=callback;}};
    nodes.push(el);
    return el;
  }
  const document = {prerendering,getElementById:key=>ids[key]??=node(),createElement:node,querySelector:()=>null,
    addEventListener(name,callback){events[name]=callback;}};
  vm.runInNewContext(read('software-catalog.js'),{document,location:{search},URL,URLSearchParams,AbortSignal,
    fetch:async()=>({ok:true,json:async()=>({items:[item],purchasingEnabled:enabled})}),window:{rkMarketing}});
  await new Promise(resolve=>setImmediate(resolve));
  assert.ok(ids['software-retry'].hidden,'catalog rendered without errors');
  return {events,nodes,links:nodes.filter(n=>n.href),link:title=>nodes.find(n=>n.href&&n.textContent===title)};
}

test('both Windows downloads explain how to check the publisher and when to stop',async()=>{
  for (const item of [kinfolio,pocket]) {
    const {nodes}=await browse(item);
    const copy=nodes.map(node=>node.textContent).join(' ');
    assert.match(copy,/Signed by Real Knowledge LLC/);
    assert.match(copy,/Properties → Digital Signatures → Details/);
    assert.match(copy,/Don’t run .*SmartScreen blocks/);
    assert.match(copy,/signature is missing or invalid/);
    assert.match(copy,/publisher isn’t Real Knowledge LLC/);
    assert.doesNotMatch(copy,/unsigned|unknown publisher|run anyway/i);
  }
});

test('Kinfolio and trial download requests use the right channel and stay separate from paid checkout',async()=>{
  for (const [item,label,url] of [[kinfolio,'Download free',installer],[pocket,'Download free trial',trial]]) {
    const purchase=[],software=[];
    let source='youtube';
    const {links,link}=await browse(item,{signal:step=>purchase.push(step),
      software:(...args)=>software.push(args),softwareSource:()=>source});
    const download=link(label);
    assert.equal(download.href,url+'&src=youtube');
    assert.deepEqual(software,[['view',item.id,item.version]]);
    for (const a of links.filter(a=>a!==download)) {
      assert.ok(!a.href.includes('src='));
      a.events.click?.();
    }
    assert.deepEqual(purchase,item.free?['products']:['products','clicks']);
    assert.equal(software.length,1);
    source='instagram';
    download.events.click({});
    assert.equal(download.href,url+'&src=instagram');
    assert.deepEqual(software[1],['download',item.id,item.version]);
    source='linkedin';
    download.events.auxclick({button:1});
    assert.equal(download.href,url+'&src=linkedin');
    assert.equal(software.length,3);
    download.events.auxclick({button:2});
    download.events.click({defaultPrevented:true});
    assert.equal(software.length,3);
    assert.deepEqual(purchase,item.free?['products']:['products','clicks']);
    const accepted=['direct','referral','facebook','search','pinterest','tiktok'];
    for(const channel of [...accepted,'',undefined,'instagram&user=123','session-id','youtube-find','pinterest&user=123']) {
      source=channel;
      download.events.contextmenu();
      assert.equal(download.href,accepted.includes(channel)?url+'&src='+channel:url);
    }
    for(const channel of ['pinterest','tiktok']) {
      source=channel;
      download.events.click({});
      assert.equal(download.href,url+'&src='+channel);
      assert.deepEqual(software.at(-1),['download',item.id,item.version]);
    }
  }
});

test('optional measurement never blocks download links and strips a stale source when disabled',async()=>{
  for (const helper of [undefined,{},{
    signal(){throw Error('blocked');},software(){throw Error('blocked');},softwareSource(){throw Error('blocked');}
  }]) {
    const page=await browse(kinfolio,helper);
    const download=page.link('Download free');
    download.events.click({});
    assert.equal(download.href,installer);
  }
  let source='instagram';
  const page=await browse(pocket,{softwareSource:()=>source},{enabled:false});
  assert.equal(page.link('Buy unlimited sessions'),undefined);
  const download=page.link('Download free trial');
  assert.equal(download.href,trial+'&src=instagram');
  source='';
  download.events.click({});
  assert.equal(download.href,trial);
  const signed='https://storage.googleapis.com/example/file?signature=example';
  const alt=await browse({...kinfolio,downloadUrl:signed},{softwareSource:()=> 'linkedin'});
  assert.equal(alt.link('Download free').href,signed);
});

test('only a displayed program detail page counts, including after prerender activation',async()=>{
  const events=[];
  const helper={software:(...args)=>events.push(args)};
  await browse(kinfolio,helper,{search:''});
  await browse(kinfolio,helper,{search:'?id=absent'});
  await browse({...kinfolio,id:'other-program'},helper);
  const page=await browse(kinfolio,helper,{prerendering:true});
  assert.deepEqual(events,[]);
  page.events.prerenderingchange();
  assert.deepEqual(events,[['view','kinfolio','1.28']]);
});

test('Kinfolio 1.28 shows cleanup previews and verified installer files only for the matching release',async()=>{
  const [sha256,downloadName]=read('assets/kinfolio/Kinfolio-1.28-Setup-x64.exe.sha256.txt').trim().split(/\s+/);
  const release={...kinfolio,sha256,downloadName,downloadBytes:130243640};
  const page=await browse(release);
  assert.equal(page.link('Download free').href,installer);
  assert.equal(page.link('Checksum file').href,'assets/kinfolio/'+downloadName+'.sha256.txt');
  assert.equal(page.link('Components and licenses').href,'assets/kinfolio/Kinfolio-1.28-Components.txt');
  assert.equal(page.links.filter(a=>a.href.endsWith('.png')).length,2);
  assert.ok(page.links.some(a=>a.href==='#kinfolio-cleanup'));
  for (const changed of [{sha256:'0'.repeat(64)},{downloadName:'different.exe'},{version:'1.29'}]){
    const preview=await browse({...release,...changed});
    assert.equal(preview.link('Checksum file'),undefined);
    assert.equal(preview.link('Components and licenses'),undefined);
  }
  for (const item of [{...kinfolio,version:'1.22'},pocket]){
    const unrelated=await browse(item);
    assert.ok(!unrelated.links.some(a=>a.href.includes('kinfolio-cleanup')||a.href.includes('Kinfolio-1.28-')));
  }
});

test('Pocket Ferry trial attachments remain available across version changes',()=>{
  for(const version of ['1.1','1.2']){
    const filename='PocketFerry-'+version+'-Setup-x64.exe';
    const path='/assets/pocket-ferry/'+filename;
    const route=JSON.parse(read('firebase.json')).hosting.headers.find(h=>h.source===path);
    assert.equal(route.headers.find(h=>h.key==='Content-Disposition').value,
      'attachment; filename="'+filename+'"');
    assert.ok(read('scripts/build-hosting.cjs').includes(path.slice(1)));
  }
});

test('Pocket Ferry 1.2 explains the hotspot option and keeps the signed trial, purchase and metrics together',async()=>{
  const dir='assets/pocket-ferry/';
  const checksum=dir+'PocketFerry-1.2-Setup-x64.exe.sha256.txt';
  const [sha256,downloadName]=read(checksum).trim().split(/\s+/);
  const bytes=readFileSync(join(__dirname,'..',dir,downloadName));
  assert.equal(require('node:crypto').createHash('sha256').update(bytes).digest('hex'),sha256);
  const release={...pocket,version:'1.2',sha256,downloadName,downloadBytes:bytes.length};
  const events=[];
  const page=await browse(release,{software:(...args)=>events.push(args)});
  const copy=page.nodes.map(n=>n.textContent).join(' ');
  assert.equal(page.link('How to use a hotspot ↓').href,'#pocket-ferry-hotspot');
  assert.ok(page.nodes.some(n=>n.id==='pocket-ferry-hotspot'));
  assert.match(copy,/Personal Hotspot on your iPhone/);
  assert.match(copy,/Mobile Hotspot on Android/);
  assert.match(copy,/strong password/);
  assert.match(copy,/without encryption/);
  assert.match(copy,/Some hotspots block local connections/);
  assert.match(copy,/60 seconds/);
  assert.match(copy,/3 free transfer sessions/);
  assert.match(copy,/\$4\.99 once/);
  assert.equal(page.link('Buy unlimited sessions').href,pocket.checkoutUrl);
  assert.equal(page.link('Checksum file').href,checksum);
  assert.equal(page.link('Download free trial').href,trial);
  page.link('Download free trial').events.click({});
  assert.deepEqual(events,[['view','pocket-ferry','1.2'],['download','pocket-ferry','1.2']]);
  for(const change of [{version:'1.1'},{downloadName:'wrong.exe'},{sha256:'f'.repeat(64)}]){
    const preview=await browse({...release,...change});
    assert.equal(preview.link('Checksum file'),undefined);
  }
  for(const other of [pocket,kinfolio]){
    const preview=await browse(other);
    assert.equal(preview.link('How to use a hotspot ↓'),undefined);
  }
});
