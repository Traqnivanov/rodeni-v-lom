/* Package A: browser-local simulation only. No Auth, API, database or credentials. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.RodeniReview = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const VERSION = 1, KEY = 'rodeni-registered-review-v1', DAY = 86400000;
  const places = [
    {id:'BG-KOV',name:'Ковачица',country:'България',community:'Лом',root:true},
    {id:'BG-LOM',name:'Лом',country:'България',community:'Лом',root:true},
    {id:'BG-MON',name:'Монтана',country:'България',community:'Монтана',root:true},
    {id:'BG-VAR',name:'Варна',country:'България',community:'Варна',root:true},
    {id:'BG-SOF',name:'София',country:'България'},
    {id:'DE-MUC',name:'Мюнхен',country:'Германия'},
    {id:'DE-BER',name:'Берлин',country:'Германия'},
    {id:'ES-BCN',name:'Барселона',country:'Испания'}
  ];
  const helpOptions=['малък пакет','документи','да предам нещо на човек','информация за пътуването','друго малко нещо'];
  const topics = ['Живот на място','Институции','Транспорт','Към кого да се обърна','Друга информация или насока'];
  const people = {
    maria:{id:'maria',name:'Мария',root:'BG-KOV',current:'DE-MUC',guidance:true,inbound:true},
    ivan:{id:'ivan',name:'Иван',root:'BG-LOM',current:'DE-MUC',inbound:true,
      trip:{from:'DE-MUC',to:'BG-LOM',start:'2026-12-21',end:'2026-12-21',help:true}}
  };
  const place = id => places.find(p=>p.id===id);
  const clone = x => JSON.parse(JSON.stringify(x));
  const validDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s||'') && Number.isFinite(Date.parse(s+'T00:00:00Z')) && new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
  const overlaps = (a,b) => a.start<=b.end && b.start<=a.end;
  const dateAt = now => new Date(now).toISOString().slice(0,10);
  function initial() {return {version:VERSION,auth:'demo-a',clock:null,mode:'none',seq:0,accounts:{'demo-a':account(), 'demo-b':account()}};}
  function account() {return {emailConfirmed:true,onboarded:false,context:null,pending:{root:'BG-KOV',current:'DE-MUC'},draft:null,
    inbound:false,needs:{guidance:null,travel:null},focusNeed:'guidance',trip:null,relationships:{},requests:[],sent:[],declines:{},blocks:[],messages:[],visited:false};}
  function now(db) {return db.clock===null?Date.now():db.clock;}
  function user(db) {return db.auth?db.accounts[db.auth]:null;}
  // Calendar 12 months, rather than a fixed 365-day year.
  function currentFresh(db,u=user(db)) {
    if(!u?.context) return false;
    const expires=new Date(u.context.confirmedAt); expires.setUTCMonth(expires.getUTCMonth()+12);
    return now(db)<expires.getTime();
  }
  function selectedNeed(u,kind) {return u?.needs?.[kind||u.focusNeed];}
  function activeNeed(db,u=user(db),kind) {const n=selectedNeed(u,kind);return !!n && n.status==='active' &&
    (n.kind==='guidance'?now(db)<n.expiresAt:dateAt(now(db))<=n.end);}
  function activeTrip(db,u=user(db)) {return !!u?.trip && u.trip.status==='active' && dateAt(now(db))<=(u.trip.returnEnd||u.trip.end);}
  function reasonValid(db,r,u=user(db)) {
    if(r.source==='guidance')return activeNeed(db,u,'guidance')&&u.needs.guidance.place===r.place&&u.needs.guidance.topic===r.topic;
    if(r.source==='travel')return activeNeed(db,u,'travel')&&u.needs.travel.from===r.from&&u.needs.travel.to===r.to&&overlaps(u.needs.travel,r);
    if(r.source==='trip'){const t=u.trip;if(!activeTrip(db,u)||!t.help)return false;const outward=dateAt(now(db))<=t.end&&t.from===r.from&&t.to===r.to&&overlaps(t,r);const returning=t.returnStart&&dateAt(now(db))<=t.returnEnd&&t.to===r.from&&t.from===r.to&&overlaps({start:t.returnStart,end:t.returnEnd},r);return !!(outward||returning);}
    const p=people[r.person];
    return !!p&&!!u.context&&(p.root===u.context.root || (currentFresh(db,u)&&p.current===u.context.current&&place(p.root)?.community===place(u.context.root)?.community));
  }
  function reconcile(db) {
    for(const u of Object.values(db.accounts)) {
      for(const kind of ['guidance','travel'])if(u.needs[kind]?.status==='active'&&!activeNeed(db,u,kind))u.needs[kind].status='expired';
      if(u.trip?.status==='active'&&!activeTrip(db,u))u.trip.status='expired';
      for(const r of u.requests)if(r.status==='pending'&&(!reasonValid(db,r,u)||u.blocks.includes(r.person)))r.status='obsolete';
    }
    return db;
  }
  function candidate(db,kind) {
    const u=user(db); if(!u?.onboarded||!u.emailConfirmed)return null;
    const n=selectedNeed(u,kind);let p,reason,source={source:'normal'};
    if(activeNeed(db,u,kind)) {
      if(n.kind==='guidance') {p=people.maria;if(n.place!==p.current||!p.guidance)return null;
        reason='Мария живее в '+place(p.current).name+' и е избрала да споделя информация и насоки.';
        source={source:'guidance',place:n.place,topic:n.topic};
      } else {p=people.ivan;const t=p.trip;if(dateAt(now(db))>t.end||n.from!==t.from||n.to!==t.to||!overlaps(n,t))return null;
        reason='Иван пътува Мюнхен → Лом на 21 декември и е разрешил молби за помощ по пътуването.';
        source={source:'travel',from:t.from,to:t.to,start:t.start,end:t.end};
      }
    } else {p=people.maria;if(!reasonValid(db,{person:p.id,source:'normal'}))return null;
      reason=p.root===u.context.root?'И двамата сте от '+place(p.root).name+'.':'От общността Лом сте и живеете в Мюнхен.';
    }
    if(u.blocks.includes(p.id)||db.mode==='blocked')return null;
    const accepted=u.relationships[p.id]==='accepted';
    if(db.mode==='none'&&!accepted)return null;
    // Accepted people require a current need/moment; the permanent list is People.
    if(accepted&&!activeNeed(db,u,kind))return null;
    if(!accepted&&(db.mode==='off'||db.mode==='declined'||db.mode==='limited'||(u.declines[p.id]||0)>now(db)||
      u.sent.filter(t=>now(db)-t<DAY).length>=5||u.requests.some(r=>r.person===p.id&&r.status==='pending')))return null;
    return {person:p.id,name:p.name,reason,accepted,source};
  }
  function aggregate(db,id) {
    const u=user(db),root=place(u?.context?.root);if(!root)return null;
    if(id==='DE-MUC'&&root.community==='Лом')return {band:'25+',scope:root.id==='BG-LOM'?'exact':'broader',community:'Лом'};
    if(id==='ES-BCN'&&root.community==='Лом')return {band:'5+',scope:'broader',community:'Лом'};
    return null;
  }
  function requireUser(db) {
    const u=user(db); if(!u)throw Error('Влез отново, за да продължиш.');
    if(!u.emailConfirmed)throw Error('Първо потвърди имейла си.');return u;
  }
  function validateWindow(p) {
    if(!place(p.from)||!place(p.to)||p.from===p.to)throw Error('Избери различни места за „От“ и „До“.');
    if(!validDate(p.start)||!validDate(p.end)||p.end<p.start)throw Error('Избери валидна дата или период.');
  }
  function dispatch(input,type,p={}) {
    // Transaction-like clone for the harness: failed validation never partially saves.
    const db=clone(input);reconcile(db);
    if(type==='LOGIN') {if(!db.accounts[p.id])throw Error('Непознат демо профил.');db.auth=p.id;reconcile(db);return db;}
    if(type==='INTERRUPT'){db.auth=null;return db;}
    if(type==='CLOCK'){db.clock=p.at;return reconcile(db);}
    if(type==='MODE'){db.mode=p.mode;return db;}
    if(type==='RESET')return initial();
    const u=requireUser(db);
    if(type==='LOGOUT'){u.draft=null;db.auth=null;return db;}
    if(type==='DRAFT'){u.draft={kind:p.kind,data:clone(p.data)};return db;}
    if(type==='CANCEL_DRAFT'){u.draft=null;return db;}
    if(type==='ONBOARD') {
      if(u.onboarded)throw Error('Местата вече са потвърдени. Променяй ги през „Ти“.');
      if(!p.name?.trim())throw Error('Въведи име или прякор.');
      if(!place(p.root)?.root||!place(p.current))throw Error('Избери разпознати места.');
      u.context={name:p.name.trim(),root:p.root,current:p.current,confirmedAt:now(db)};
      u.onboarded=true;u.pending=null;u.draft=null;return db;
    }
    if(!u.onboarded)throw Error('Първо потвърди местата си.');
    if(type==='CONTEXT') {
      if(!['root','current'].includes(p.field)||!place(p.value)||(p.field==='root'&&!place(p.value).root))throw Error('Избери разпознато място.');
      u.context[p.field]=p.value;if(p.field==='current')u.context.confirmedAt=now(db);u.draft=null;
    }
    if(type==='PERMISSION')u.inbound=!!p.on;
    if(type==='NEED') {
      if(p.kind==='guidance') {if(!place(p.place)||!topics.includes(p.topic))throw Error('Избери едно място и една тема.');}
      else if(p.kind==='travel') {validateWindow(p);if(p.end<dateAt(now(db)))throw Error('Периодът вече е приключил.');}
      else throw Error('Избери вид нужда.');
      const id=u.needs[p.kind]?.id||'need-'+(++db.seq);
      u.needs[p.kind]={...clone(p),id,status:'active',confirmedAt:now(db),expiresAt:now(db)+30*DAY};u.focusNeed=p.kind;u.draft=null;
    }
    if(type==='FINISH_NEED'&&selectedNeed(u,p.kind))selectedNeed(u,p.kind).status='closed';
    if(type==='FOCUS_NEED'&&['guidance','travel'].includes(p.kind))u.focusNeed=p.kind;
    if(type==='TRIP') {
      validateWindow(p);if((p.returnEnd||p.end)<dateAt(now(db)))throw Error('Периодът вече е приключил.');
      if(p.returnStart||p.returnEnd){if(!validDate(p.returnStart)||!validDate(p.returnEnd)||p.returnStart<p.end||p.returnEnd<p.returnStart)throw Error('Провери периода за връщане.');}
      if(!Array.isArray(p.helpKinds)||p.helpKinds.some(k=>!helpOptions.includes(k)))throw Error('Провери избраната помощ.');
      p={...p,help:p.helpKinds.length>0};
      if(p.helpConfirmed!==true)throw Error('Потвърди отново избора за помощ по това пътуване.');
      u.trip={...clone(p),id:u.trip?.id||'trip-'+(++db.seq),status:'active'};u.draft=null;
    }
    if(type==='CANCEL_TRIP'&&u.trip)u.trip.status='cancelled';
    if(type==='SEND') {
      const c=candidate(db,p.kind);
      if(!c||c.accepted||p.person!==c.person)throw Error('Тази заявка вече не е налична. Провери актуалното състояние.');
      u.requests.push({id:'request-'+(++db.seq),person:c.person,direction:'out',status:'pending',...clone(c.source)});
      u.sent.push(now(db));u.draft=null;
    }
    if(type==='TRIP_INCOMING') {
      const t=u.trip;if(!activeTrip(db,u)||!t.help)throw Error('Първо разреши помощ по активно пътуване.');
      if(!u.blocks.includes('maria')&&u.relationships.maria!=='accepted'&&!u.requests.some(r=>r.person==='maria'&&r.status==='pending'))
        u.requests.push({id:'request-'+(++db.seq),person:'maria',direction:'in',status:'pending',source:'trip',from:t.from,to:t.to,start:t.start,end:t.end});
    }
    if(type==='INCOMING') {
      // Explicit fixture injection represents an already received request, not new routing.

      if(!u.requests.some(r=>r.person==='maria'&&r.status==='pending')&&u.relationships.maria!=='accepted'&&!u.blocks.includes('maria'))
        u.requests.push({id:'request-'+(++db.seq),person:'maria',direction:'in',status:'pending',source:'normal'});
    }
    if(type==='ACCEPT'||type==='DECLINE'||type==='WITHDRAW') {
      const r=u.requests.find(r=>r.id===p.id);
      if(!r||r.status!=='pending'||(type==='WITHDRAW'?r.direction!=='out':r.direction!=='in'))throw Error('Заявката вече не чака това действие.');
      if(u.blocks.includes(r.person)||db.mode==='blocked'||!reasonValid(db,r))throw Error('Заявката вече не е актуална.');
      if(type==='ACCEPT'){r.status='accepted';u.relationships[r.person]='accepted';}
      if(type==='DECLINE'){r.status='declined';u.declines[r.person]=now(db)+90*DAY;}
      if(type==='WITHDRAW')r.status='withdrawn';
    }
    if(type==='RECEIVE_ACCEPT') {const r=u.requests.find(r=>r.id===p.id);if(!r||r.status!=='pending'||r.direction!=='out'||!reasonValid(db,r)||u.blocks.includes(r.person)||db.mode==='blocked')throw Error('Заявката вече не може да бъде приета.');r.status='accepted';u.relationships[r.person]='accepted';}
    if(type==='REMOVE'||type==='BLOCK') {if(!people[p.person])throw Error('Непознат човек.');delete u.relationships[p.person];if(type==='BLOCK'&&!u.blocks.includes(p.person))u.blocks.push(p.person);}
    if(type==='UNBLOCK')u.blocks=u.blocks.filter(id=>id!==p.person);
    if(type==='MESSAGE'){if(!canChat(db,p.person))throw Error('Разговорът вече не е достъпен.');if(!p.text?.trim())throw Error('Напиши съобщение.');u.messages.push({person:p.person,text:p.text.trim().slice(0,1000)});u.draft=null;}
    if(type==='VISIT')u.visited=true;
    return reconcile(db);
  }
  function canChat(db,id) {const u=user(db);return !!u?.emailConfirmed&&u.onboarded&&u.relationships[id]==='accepted'&&!u.blocks.includes(id)&&db.mode!=='blocked';}
  function load(storage) {
    try {const db=JSON.parse(storage.getItem(KEY)||'null');
      if(db?.version===VERSION&&['demo-a','demo-b'].every(id=>db.accounts?.[id]?.needs&&Array.isArray(db.accounts[id].requests)&&Array.isArray(db.accounts[id].blocks)&&Array.isArray(db.accounts[id].messages))&&(!db.auth||db.accounts[db.auth]))return reconcile(db);
    } catch(_) {}return initial();
  }
  function save(db,storage) {try{storage.setItem(KEY,JSON.stringify(db));return true;}catch(_){return false;}}
  return {VERSION,KEY,DAY,places,topics,helpOptions,people,place,selectedNeed,initial,now,user,currentFresh,activeNeed,activeTrip,reasonValid,reconcile,candidate,aggregate,dispatch,canChat,load,save,validDate,overlaps};
});
