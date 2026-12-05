/* Run: node review/registered-review-render-scenarios.js.
 * Executes the real renderer with a minimal DOM adapter; this is not browser/visual QA. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const R=require('./registered-review-state.js'),source=fs.readFileSync(require.resolve('./registered-review-ui.js'),'utf8');
const D=(s,t,p)=>R.dispatch(s,t,p),g={kind:'guidance',place:'DE-MUC',topic:R.topics[0]},travel={kind:'travel',from:'DE-MUC',to:'BG-LOM',start:'2026-12-21',end:'2026-12-21'},trip={...travel,helpKinds:['документи'],helpConfirmed:true};let passed=0;
function test(name,fn){fn();console.log('PASS '+name);passed++;}
function base(current='DE-MUC',root='BG-KOV'){return D(D(R.initial(),'CLOCK',{at:Date.parse('2026-12-05T12:00:00Z')}),'ONBOARD',{name:'Тест',root,current});}
function render(db,page='home'){
 const element=()=>({innerHTML:'',hidden:false,addEventListener(){},querySelector(){return null},querySelectorAll(){return []}});
 const ids=Object.fromEntries(['app','nav','scenario','review-state'].map(id=>[id,element()]));let stored=JSON.stringify(db);
 const window={RodeniReview:R,scrollTo(){}};
 vm.runInNewContext(source,{window,sessionStorage:{getItem:()=>stored,setItem:(k,v)=>stored=v},document:{getElementById:id=>ids[id],querySelectorAll:()=>[]},Date,Intl});
 if(page!=='home')window.ReviewDemo.navigate(page);
 const html=ids.app.innerHTML;return {html,text:html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' '),state:JSON.parse(stored)};
}
const count=(html,s)=>html.split(s).length-1;
test('presence survives active Guidance, Travel, recipient OFF, block, decline and limit without hidden reason disclosure',()=>{
 for(const kind of ['guidance','travel'])for(const mode of ['none','off','blocked','declined','limited']){
  const d=D(D(base(),'NEED',kind==='guidance'?g:travel),'MODE',{mode}),h=render(d).html;
  assert.equal(count(h,'25+'),1);assert(h.includes('остава активно')||h.includes('остава активна'));assert(!h.includes('data-action="choose"'));
  assert(!h.includes('Примерен допустим човек'));assert(!/OFF|decline|rate|блокиран|лимит/.test(h));
 }
});
test('first and repeat empty entry keep one existing band and one leading need action',()=>{
 let d=base('ES-BCN');for(let i=0;i<2;i++){const r=render(d);assert.equal(count(r.html,'5+'),1);assert.equal(count(r.html,'data-action="choose"'),1);assert(r.text.includes('от общността Лом'));assert(!r.text.includes('от Ковачица'));d=r.state;}
});
test('unknown/suppressed fixture gives no invented presence and no zero',()=>{const r=render(base('DE-MUC','BG-VAR'));assert(!/25\+|5\+|0 души/.test(r.html));assert(r.text.includes('не показваме публичен брой'));assert(r.text.includes('не означава, че няма хора'));assert.equal(count(r.html,'data-action="choose"'),1);});
test('personal Travel alone is shown and never asks the same generic question',()=>{const h=render(D(base(),'TRIP',trip)).html;assert(h.includes('Пътуването ти е активно'));assert(h.includes('Мюнхен → Лом'));assert(h.includes('21 декември'));assert(h.includes('Управлявай пътуването'));assert(!h.includes('data-action="choose"'));assert.equal(count(h,'25+'),1);});
test('incoming plus both needs plus own trip keeps three action cards and accessible trip management',()=>{let d=D(D(D(base(),'NEED',g),'NEED',travel),'TRIP',trip);d=D(d,'INCOMING');const h=render(d).html;assert.equal(count(h,'class="card"'),3);assert.equal(count(h,'25+'),1);assert(h.indexOf('Чака теб')<h.indexOf('Нужда от насока'));assert(h.includes('Управлявай пътуването'));assert(h.includes('Активно пътуване'));assert(!h.includes('data-action="choose"'));});
test('outgoing pending remains status, not no-result or another incoming decision',()=>{let d=D(D(base(),'NEED',g),'MODE',{mode:'eligible'});d=D(d,'SEND',{person:'maria',kind:'guidance'});const h=render(d).html;assert(h.includes('чака отговор'));assert(!h.includes('Чака теб'));assert(!h.includes('Засега няма подходяща'));assert.equal(count(h,'25+'),1);});
test('full cards do not hide an outgoing request status',()=>{let d=D(D(D(base(),'NEED',g),'NEED',travel),'TRIP',trip);d=D(d,'MODE',{mode:'eligible'});d=D(d,'SEND',{person:'ivan',kind:'travel'});const h=render(d).html;assert.equal(count(h,'class="card"'),3);assert(h.includes('aria-label="Изпратена заявка"'));assert(h.includes('Прегледай заявката'));});
test('Current and need-place scopes stay distinct; a city band never claims help availability',()=>{let d=D(base(),'NEED',{...g,place:'ES-BCN'}),h=render(d).html;assert(h.includes('В Мюнхен има <strong>25+</strong>'));assert(!h.includes('<strong>5+</strong>'));assert(h.includes('Барселона'));assert(h.includes('Общностното присъствие и възможността за лична връзка са различни'));});
test('expired Current is labelled before the place-specific band; no automatic reconfirmation',()=>{let d=base();d=D(d,'CLOCK',{at:R.user(d).context.confirmedAt+367*R.DAY});const r=render(d);assert(r.html.includes('За последно потвърденото място'));assert(r.html.indexOf('Потвърди дали')<r.html.indexOf('25+'));assert(!R.currentFresh(r.state));});
test('closed/expired trip and need are not shown as active or revived; accepted people stay available',()=>{let d=D(D(base(),'TRIP',trip),'NEED',g);d=D(d,'INCOMING');d=D(d,'ACCEPT',{id:R.user(d).requests[0].id});d=D(d,'CLOCK',{at:Date.parse('2027-01-10T12:00:00Z')});const r=render(d);assert(!r.html.includes('Пътуването ти е активно'));assert(!r.html.includes('Нуждата ти остава активна'));assert.equal(count(r.html,'25+'),1);assert.equal(R.user(r.state).trip.status,'expired');assert.equal(R.user(r.state).needs.guidance.status,'expired');assert(R.canChat(r.state,'maria'));});
test('a different need remains reachable without restarting the active one',()=>{let h=render(D(base(),'NEED',g)).html;assert(h.includes('data-action="travel"'));assert(!h.includes('data-action="guidance"'));h=render(D(base(),'NEED',travel)).html;assert(h.includes('data-action="guidance"'));assert(!h.includes('data-action="travel"'));});
console.log(passed+' render scenario groups passed');
