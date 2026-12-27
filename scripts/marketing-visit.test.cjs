'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');
const read = file => readFileSync(join(__dirname,'..',file),'utf8');

test('only storefront pages request the shared first-party visit helper',()=>{
  for(const name of ['index','business','individuals','documents','software','certifications']) {
    const page = read(name+'.html');
    assert.equal((page.match(/marketing-visit\.js/g) || []).length,1);
    assert.match(page,/referrerpolicy="origin" src="https:\/\/learn\.realknowledgeonline\.com\/shared\/marketing-visit\.js\?v=[^"]+" data-rk-stage="(?:visits|products)"/);
  }
  for(const name of ['privacy','admin/index']) assert.doesNotMatch(read(name+'.html'),/marketing-visit\.js/);
});

test('software counts a displayed product and only a live purchase click, never an existing or free download',async()=>{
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
