const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');const inline=html.match(/<script>\s*([\s\S]*?)<\/script>/);assert(inline,'Inline calculator script not found');const js=inline[1];
const nodes = {};
function make(id){ return nodes[id] ??= {id,value:'',textContent:'',style:{},hidden:true,handlers:{},attrs:{},classList:{toggle(){}},addEventListener(event,cb){this.handlers[event]=cb},setAttribute(key,v){this.attrs[key]=v},getAttribute(key){return this.attrs[key]},dispatch(event){return this.handlers[event]?.({target:this})}}; }
for(const id of ['hours','rate','share','weeks','currency','topic','message','fr','en','scenario-summary','clear-scenario','compose','copy-status','scenario-cta','reset-calculator','copy-scenario'])make(id);
for(const [id,value,min,max] of [['people','1','1','500'],['hours','10','1','60'],['rate','50','15','200'],['share','60','0','95'],['weeks','46','1','52'],['currency','CHF']])Object.assign(make(id),{value,min,max});
const topic=make('topic');topic.options=[{textContent:'Choisir'},{textContent:'Automatisation'},{textContent:'Data'}];Object.defineProperty(topic,'selectedIndex',{get(){return ({automation:1,bi:2})[topic.value]??0}});
const document={documentElement:{lang:'fr'},getElementById:make,querySelector:make,querySelectorAll:()=>[]};let clip='';const context={document,location:{href:'https://test.local/index.html',search:''},history:{replaceState(){}},navigator:{clipboard:{writeText:async t=>{clip=t}}},URL,URLSearchParams,Intl,Math,Number,String,encodeURIComponent,console};
vm.runInNewContext(js,context);
const norm=s=>s.replace(/[\u00a0\u202f ,'’]/g,'');const value=()=>norm(make('annual-value').textContent);const hrs=()=>norm(make('annual-hours').textContent);
assert.equal(value(),'13800CHF');assert.equal(hrs(),'276h');
function set(id,val,event='input'){make(id).value=String(val);make(id).dispatch(event)}
set('people',5);assert.equal(hrs(),'1380h');assert.equal(value(),'69000CHF');assert(make('team-formula').textContent.includes('5 personnes'));set('people',1);
set('currency','EUR','change');assert(value().includes('13800'));assert(value().includes('€'));set('currency','CHF','change');assert.equal(value(),'13800CHF');
set('hours',20);set('rate',80);set('share',75);set('currency','CHF','change');assert(value().includes('55200'));assert.equal(hrs(),'690h');
set('weeks',40,'change');assert(value().includes('48000'));assert.equal(hrs(),'600h');set('people',3);assert.equal(hrs(),'1800h');assert(value().includes('144000'));
make('scenario-cta').dispatch('click');assert(!make('scenario-summary').hidden);assert.equal(topic.value,'automation');assert(decodeURIComponent(make('compose').href).includes("1'800 h"));assert(decodeURIComponent(make('compose').href).includes('Collaborateurs concernés: 3'));set('message','Projet de test');assert(decodeURIComponent(make('compose').href).includes('Projet de test'));
make('en').dispatch('click');assert.equal(document.documentElement.lang,'en');assert(document.title.includes('Geneva'));assert(decodeURIComponent(make('compose').href).includes('Illustrative estimate'));
make('clear-scenario').dispatch('click');assert(make('scenario-summary').hidden);make('reset-calculator').dispatch('click');assert.equal(hrs(),'276h');assert.equal(Number(make('people').value),1);assert.equal(make('currency').value,'CHF');
set('share',0);assert.equal(hrs(),'0h');set('share',95);set('hours',60);set('rate',200);set('weeks',52,'change');assert.equal(hrs(),'2964h');
set('weeks',100,'change');assert.equal(make('weeks').value,52);set('weeks','','change');assert.equal(make('weeks').value,46);assert.equal(hrs(),'2622h');
set('people',0,'change');assert.equal(make('people').value,1);set('people',999,'change');assert.equal(make('people').value,500);set('people','','change');assert.equal(make('people').value,1);
make('copy-scenario').dispatch('click').then(()=>{assert(clip.includes("2'622"));console.log('PASS arithmetic, CHF/EUR, boundaries, weeks validation, language switch, prefilled email, reset, scenario removal and mocked clipboard.');});
