// Run from the unpacked folder with Node.js. Uses only synthetic data and mocked storage.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context={console,assert,Intl,navigator:{platform:"iPhone"},window:{matchMedia(){return {matches:false}}},localStorage:{getItem(){return null},setItem(){}},document:{querySelector(){return null}}};
vm.createContext(context);
const js=['content','ui','review','workshop','main'].map(x=>fs.readFileSync('dist/'+x+'.js','utf8'));
js.forEach(f=>new vm.Script(f));
vm.runInContext(js.slice(0,4).join('\n')+'\n'+js[4].split("document.addEventListener('click'")[0],context);
vm.runInContext(String.raw`
let markup='';modal=(heading,body)=>{markup=body};
const clean=seed();clean.comments[0].body='Sačuvani tekst';clean.drafts['teacher-test']={body:'xxx'};const migrated=prepareDemo(clean,true);
assert.equal(migrated.comments[0].body,'Sačuvani tekst');assert.equal(migrated.drafts['teacher-test'].body,'xxx');assert.equal(migrated.shared,null);assert.equal(prepareDemo(migrated).comments.length,6);
assert.equal(state.comments.length,6);assert.equal(anchors(get(2)).length,3);assert.equal(latest(),3);
for(const c of state.comments)for(const a of anchors(c))assert.ok(validAnchor(a));
assert.ok(['b','h','n'].every(id=>linkMarks(id).includes('data-mark="2"')));
assert.ok(cardsForLink(get(2),true).includes('Zaključak'));
assert.equal(new Set(mapRows().map(x=>x.key)).size,4);
for(const key of Object.keys(marksLegend)){
 const classes=mapSymbol(key).match(/class="([^"]+)"/)[1].split(' ');
 assert.ok(classes.includes('mk-'+key));assert.ok(!classes.includes(key))
}
openMap();assert.ok(markup.includes('Novi odgovor · '));assert.ok(markup.includes('mk mk-reply'));
const four=pinGeometry([28,12,16,19].map(center=>({center,height:40})),139.47);
assert.deepEqual(four.placed.map(p=>p.y),[0,40,80,120]);assert.equal(four.room,21);
assert.deepEqual(pinGeometry([],50),{placed:[],room:0});
assert.equal(pinGeometry([{center:75,height:40}],110).placed[0].y,55);
for(const height of [30,40]){
 for(const h of [25,75.2,145,620]){
  for(let n=1;n<=12;n++){
   const pins=Array.from({length:n},(_,i)=>({height,center:(i%4===0?h-1:h*(n-i)/n)}));
   const {placed,room}=pinGeometry(pins,h);
   assert.equal(placed.length,n);assert.ok(placed[0].y>=0);
   assert.ok(placed.every((p,i)=>!i||p.y>=placed[i-1].y+height));
   assert.ok(placed.at(-1).y+height<=h+room)
  }
 }
}
console.log('Verified 96 marker layouts, four colliding comments, edge cases, and isolated map symbol styles.');

assert.ok(holdButton('a').includes('Drži za V2'));
const oldQuery=document.querySelector;
const cover={style:{},remove(){this.gone=true},getBoundingClientRect(){return {top:2,bottom:112}}};
const place={classList:{add(){place.shown=true},remove(){place.shown=false}},append(x){assert.equal(x,cover)}};
document.querySelector=q=>q==='#peekParagraph'?place:{getBoundingClientRect(){return {top:0,bottom:350}}};
document.createElement=()=>cover;
holdPrevious('a');assert.ok(place.shown);assert.ok(cover.innerHTML.includes(content('a',2)));assert.ok(!cover.innerHTML.includes(content('a',3)));
releasePeek();assert.ok(!place.shown&&cover.gone);assert.equal(held,null);
version=1;assert.equal(holdButton('a'),'');holdPrevious('a');assert.equal(held,null);version=3;document.querySelector=oldQuery;
assert.equal(new Set(anchors(get(2)).map(a=>a.block)).size,3);
assert.notEqual(anchorKey(get(2)),anchorKey({...get(2),links:[]}));
assert.ok(!validAnchor({...get(2),start:get(2).start+1}));

const acts=activity();assert.equal(acts.added[0].id,'s');assert.equal(acts.removed[0].id,'r');assert.equal(acts.tasks.length,1);assert.equal(acts.incoming.length,1);
for(const k of Object.keys(acts)){updates(k);assert.ok(markup.length>110)}
assert.ok(quickButtons().includes('Pojasni pojam')); assert.equal(sortedLibrary().length,5);
courseLibrary().push({id:9,label:'<test>',body:'foo',count:14});assert.ok(quickButtons().includes('&lt;test&gt;'));assert.ok(!quickButtons().includes('Odlično'));
let pairs=0,lines=0;
function checkAll(){
 for(const b of blocks){
  if(content(b.id,3))assert.equal(replayFrames(b.id).at(-1).text,content(b.id,3));
  for(let n=1;n<=latest();n++){
   const text=content(b.id,n);
   sentences(text).forEach((part,i)=>{assert.equal(lineFrames(b.id,i,n).at(-1).part,part);lines++});
   for(let prev=1;prev<n;prev++){
    const first=content(b.id,prev);const delta=wordDiff(first,text);
    const restore=tag=>delta.replace(new RegExp('<'+tag+'>.*?</'+tag+'>','gs'),'').replace(/<[^>]+>/g,'').trim().replace(/ +/g,' ');
    assert.equal(restore('del'),esc(text));assert.equal(restore('ins'),esc(first));pairs++
   }
  }
 }
}
checkAll();
assert.ok(lineFrames('a',0,3).some(x=>x.removed));assert.ok(lineFrames('s',0,3).some(x=>x.label==='Naveden izvor'));
assert.ok(!thread({...get(1),body:'<span>b</span>'},true).includes('<span>b</span>'));
assert.equal(visibleComments().length,4);assert.equal(visibleComments('done').length,2);
assert.ok(!decide(get(6),false,''));assert.ok(decide(get(6),true,'Odlično'));assert.ok(get(6).resolved);
const old=content('b',3),test={v:3,block:'b',kind:'edit',after:old.replace('spremnosti mladih da se uključe','stvarnog uključivanja mladih'),why:'Usklađeno.'};
assert.ok(sendRevision(get(2),test));role='student';
assert.ok(sendRevision(get(2),{...test,after:old}));assert.equal(sendRevision(get(2),test),'');assert.equal(latest(),4);assert.equal(content('b',3),old);assert.equal(content('b',4),test.after);
assert.ok(sendRevision(get(2),test));assert.ok(!decide(get(2),true,''));
role='teacher';assert.ok(decide(get(2),false,'Pojasni obuhvat.'));role='student';
assert.equal(sendRevision(get(2),{...test,v:4,kind:'keep',why:'Zadržavam tekst.'}),'');assert.equal(latest(),4);
role='teacher';assert.ok(decide(get(2),true,''));assert.equal(get(2).proofs.length,2);
const rev=JSON.parse(JSON.stringify(state));state=prepareDemo(rev);assert.equal(latest(),4);assert.equal(content('b',4),test.after);
assert.ok(!graph().includes('undefined'));checkAll();
state.baseline=4;state.reviewedEvents=state.eventNo;assert.equal(activity().all.length,0);assert.equal(activity().incoming.length,0);
state.privateText='TAJNA';state.planText='OSOBNO';together(0);assert.ok(markup.includes(get(1).quote));assert.ok(!markup.includes('TAJNA'));assert.ok(!markup.includes('OSOBNO'));
const item=recordMeeting(get(2));item.kind='task';item.text='Doradi <script>primjer</script>';meetingDraft().due='2026-12-21';commitMinutes();
assert.ok(markup.includes('&lt;script&gt;'));assert.ok(!markup.includes('TAJNA'));assert.ok(!markup.includes('OSOBNO'));assert.ok(!markup.includes('<script>'));
assert.ok(state.minutes[0].confirmed.teacher&&!state.minutes[0].confirmed.student);assert.equal(state.minutes[0].items[1].parts.length,3);
assert.ok(!JSON.stringify(state.minutes[0]).includes('TAJNA'));assert.ok(!JSON.stringify(state.minutes[0]).includes('OSOBNO'));
reviewAction('ack','1',1);assert.ok(!state.minutes[0].confirmed.student);
assert.ok(minutesBody({...state.minutes[0],due:''}).includes('Rok sljedeće predaje · Nije dogovoren'));
role='student';reviewAction('ack','1',1);assert.ok(state.minutes[0].confirmed.student);assert.ok(!thread(get(1),true).includes('saveit'));
const snapshots=state.minutes[0].items[0].question;get(1).body='naknadna izmjena';assert.equal(state.minutes[0].items[0].question,snapshots);
console.log('Verified migration, press/release state, multi-anchor binding, all filters and map symbols, template ordering, '+pairs+' reversible diffs, '+lines+' sentence endpoints across two test rounds, V4, return / keep / accept, minutes and private note separation.');
`,context);
