import test from 'node:test';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {catalog,register,validate,run,rules,audit} from './ductura-verify.mjs';

const url='https://example.invalid/test';
const revision='a'.repeat(40);
const pilot=JSON.parse(readFileSync(new URL('../docs/plan/ekrani/pilot-1.22.json',import.meta.url)));
const row=register(catalog,[pilot]).find(x=>x.id==='S001' && x.role==='Student');
const report=()=>{const r=({
  id:row.id,role:row.role,route:row.route,revision,fixture:'dva rada',
  views:[320,390,820,1024,1440,1920].flatMap(width=>['dark','light'].map(theme=>({
    width,theme,pair:url,approved:true,review:'Uspoređeno',fixture:'dva rada',referenceFixture:'dva rada',
    metrics:[{name:'redak',target:52,actual:52}],overflow:0,shift:0,drift:0
  }))),
  components:[{path:'ui/list',owner:'ui',reused:true,consumers:['S001']}],
  regressions:{S001:url},controls:['open'],actions:[{id:'open',expected:'opened',actual:'opened',proof:url,storage:'temporary',afterLogout:'clear',otherSession:'local'}],
  states:Object.fromEntries('initial loading empty error long open return offline'.split(' ').map(k=>[k,url])),
  returns:[{id:"open",before:{focus:1,scroll:0,filter:'',query:'',selection:1},after:{focus:1,scroll:0,filter:'',query:'',selection:1}}],
  bugs:[],timings:[{name:'open',samples:20,budget:200,p95:110}],
  local:Object.fromEntries('types lint tokens accessibility related integration'.split(' ').map(k=>[k,url])),
  completeCI:true,jobs:[{name:'qa',result:'success'}],method:'test',costNote:'local',
  decisions:[],main:revision,deployed:revision,postMerge:url,liveCheck:url
});
r.inventory=url;
Object.assign(r.actions[0],{opens:true,parent:null,captures:r.views.map(({width,theme})=>({width,theme,pair:url,back:url,approved:true,review:'Uspoređeno'}))});
return r;
};
test('G107 odbija cikluse, izgubljen povratak i nepotpunu seriju',()=>{
  for(const change of [x=>x.actions[0].parent='open',x=>delete x.returns[0].id,x=>x.actions[0].captures.pop(),x=>x.actions[0].captures[0].approved=false,x=>delete x.actions[0].opens]){
    const x=report();change(x);assert(audit(x,row,revision).some(e=>e.startsWith('G107 ')));
  }
});

test('S001 prvo provjerava 20 izvornih parova s obje strane',()=>{
  const r=row.record;
  validate(catalog,[r]);
  for(const mode of ['list','grid']){
    const scan=r.prototypeSweep[mode];
    assert.equal(scan.count,1601);
    assert(scan.maxOverflow<=1);
  }
  assert.equal(r.prototype,'14e9b2eb1b72e0a7a73a3d5c9419847839542bdf');
  assert.equal(r.revision,'40d34000755c07ac7d0d12990ced91102d473d9f');
  for(const mode of ['popis','mreza'])for(const width of [320,390,600,768,820,900,1024,1180,1366,1440]){
    const p=r.pairs.find(x=>x.file===mode+'-'+width+'.png');
    assert.equal(p.width,width);
    assert.equal(p.different===0,p.hashes[0]===p.hashes[1]);
  }
  assert.equal(r.pairs.length,20);
  assert.equal(r.checks.length,7);
});
test('G87–G107 prihvaćaju cjelovit ogledni izvještaj',()=>assert.deepEqual(audit(report(),row,revision),[]));
const broken=[
  x=>x.views[0].approved=false,x=>x.views[0].metrics[0].actual=58,x=>x.views.pop(),
  x=>x.components[0].reused=false,x=>x.views[1].shift=3,x=>x.views[0].drift=2,
  x=>x.controls.push('dead'),x=>delete x.states.error,x=>x.returns[0].after.focus=2,
  x=>x.actions[0].storage='?',x=>x.bugs.push({id:'B'}),x=>x.timings[0].p95=300,
  x=>delete x.local.tokens,x=>x.views[1].fixture='other',x=>delete x.regressions.S001,
  x=>x.jobs.push({name:'ui',result:'failure'}),x=>x.method='',x=>x.decisions.push({rule:'G87'}),
  x=>x.deployed='b'.repeat(40),x=>x.revision='c'.repeat(40),x=>delete x.inventory
];
for(const [i,id] of rules.entries())test(id+' otkriva odstupanje',()=>{
  const x=report(); broken[i](x); assert(audit(x,row,revision).some(e=>e.startsWith(id+' ')));
});
test('S001 ne prenosi dokaz na drugu ulogu ili produkciju',()=>{
  const r=pilot;
  assert.throws(()=>validate(catalog,[{...r,role:'Nastavnik'}]));
  assert.throws(()=>validate(catalog,[{...r,status:{production:r.status.main}}]));
  assert.throws(()=>validate(catalog,[r,r]));
  assert.throws(()=>validate(catalog,[{...r,checks:[]}]));
});
test('registar i dokumentacija prate sve uloge',()=>{
  assert(register().length>=204);
  assert.throws(()=>validate(catalog.slice(1)));
  assert.throws(()=>validate(catalog.map(x=>({...x,route:'/same'}))));
  assert.throws(()=>run(['nepostojeci']));
  run([]);
});

import {collect, impacts, preflight} from './ductura-checks.mjs';
test('G101 ne zamjenjuje susjedne putanje',()=>{
  const mapping={'ui/list':['S001','S002']};
  assert.equal(impacts(mapping,['ui/list.ts']).length,0);
  assert.equal(impacts(mapping,['ui/list/view.ts']).length,2);
  assert.throws(()=>impacts({'ui':['S999']},['ui/file']));
});
test('G102 dohvaća i sljedeću stranicu te ne gubi drugi kvar',()=>{
  const r=collect('ductura/.github','17',p=>!p.includes('page=')?
    {head_sha:revision,status:'completed',conclusion:'failure',run_attempt:1}:
    {total_count:2,jobs:[{name:p.at(-1),status:'completed',conclusion:'failure',steps:[{name:'check',conclusion:'failure'}]}]});
  assert.equal(r.completeCI,false);
  assert.deepEqual(r.jobs.map(j=>j.name),['1','2']);
  assert.deepEqual(r.jobs[1].failedSteps,['check']);
});
test('G99 skuplja sve nalaze i uz neuspjelu prvu provjeru',()=>{
  let n=0;
  const r=preflight('.', ['task.ts'],()=>({status:n++%2}));
  assert.equal(n,6);
  assert.equal(r.filter(x=>!x.ok).length,3);
  assert.throws(()=>preflight('.', ['--help']));
});
