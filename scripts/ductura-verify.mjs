import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = new URL('../docs/plan/ekrani/', import.meta.url);
const read = file => readFileSync(new URL(file,root),'utf8');
export const catalog = JSON.parse(read('catalog.json'));
export const history = JSON.parse(read('evidence.json'));
export const rules = Array.from({length:21},(_,i)=>'G'+(87+i));
export const stages = ['design','web','server','database','qa','main','production'];
const roles = new Set(['Student','Nastavnik','Administrator ustanove','Operater','Javnost','Mrežni inženjer','Administrator aplikacije']);
const sha = /^[a-f0-9]{40}$/;
const text = s => typeof s === 'string' && s.trim().length > 0;
const unique = xs => xs.length === new Set(xs).size;
const valid = n => Number.isFinite(n) && n>=0;
const key = x => x.id+'|'+x.role;
const link = s => typeof s==='string' && /^https:\/\/[^\s]+$/.test(s);
export function validate(rows=catalog, records=history) {
  assert(rows.length>=156 && unique(rows.map(x=>x.route)), 'Katalog ruta');
  rows.forEach((s,i)=>{
    assert.equal(s.id,'S'+String(i+1).padStart(3,'0'));
    assert([s.name,s.type,s.scenario].every(text) && /^\/[^\s|]+$/.test(s.route),s.id);
    assert(s.roles.length && unique(s.roles) && s.roles.every(r=>roles.has(r)),s.id);
  });
  assert(unique(records.map(key)), 'Dvostruki dokaz');
  for(const r of records){
    const row=rows.find(x=>x.id===r.id);
    assert(row?.roles.includes(r.role) && r.route===row.route, key(r));
    assert(text(r.scope) && sha.test(r.revision) && link(r.source));
    assert(Object.keys(r.status).every(k=>stages.includes(k)));
    for(const [stage,v] of Object.entries(r.status)){
      assert(['u provjeri','prošlo','nije prošlo','blokirano','nije primjenjivo'].includes(v.state));
      assert(text(v.reason) && link(v.proof), stage);
      if(v.state==='prošlo') {
        if(['main','production'].includes(stage)) assert(sha.test(v.commit));
        if(stage==='production') assert(text(v.deployment) && v.commit===r.status.main?.commit && r.status.main.state==='prošlo');
        if(['database','server'].includes(stage)) assert(sha.test(r.server));
        if(stage==='qa') assert(r.checks?.length===7 && r.checks.every(c=>text(c) && link(c)));
      }
    }
    if(r.pairs){
      assert(unique(r.pairs.map(p=>p.file)) && sha.test(r.prototype));
      for(const p of r.pairs){
        assert(p.hashes.length===2 && p.hashes.every(h=>/^[a-f0-9]{64}$/.test(h)));
        assert([p.height,p.width,p.different].every(Number.isInteger) && p.width>0 && p.height>0 && valid(p.different) && p.different<=p.width*p.height);
        if(p.different) assert(text(r.review),'Pregled odstupanja');
      }
    }
  }
}

export function register(rows=catalog,records=history){
  const found=new Map(records.map(r=>[key(r),r]));
  return rows.flatMap(s=>s.roles.map(role=>{
    const r=found.get(key({...s,role}));
    return {...s,role,record:r,states:stages.map(k=>r?.status[k]?.state??'neprovjereno')};
  }));
}

export function markdown(){
  const data=register();
  const labels={'neprovjereno':'—','prošlo':'✓','u provjeri':'…','nije prošlo':'✗','blokirano':'B','nije primjenjivo':'n/p'};
  return ['# Evidencija ekrana','',catalog.length+' ruta i '+data.length+' kombinacije ekrana i uloge. Izvor je katalog v153 i kontekst provjere iz plana 1.0. Uloge ovdje nisu dodjela ovlasti.','',
    '✓ prošlo u navedenom opsegu · — neprovjereno · … u provjeri · ✗ nije prošlo · B blokirano · n/p nije primjenjivo. [Dokazi i ograničenja](evidence.json) vrijede za upisane revizije. [Pravila](README.md).','',
    '| ID | Ekran | Putanja | Uloga | Dizajn | WEB | Server | Baza | QA | main | Produkcija | Dokaz |',
    '|---|---|---|---|---|---|---|---|---|---|---|---|',
    ...data.map(r=>['',r.id,r.name.replaceAll('|','&#124;'),'`'+r.route+'`',r.role,...r.states.map(x=>labels[x]),r.record?'[PR]('+r.record.source+')':'—',''].join('|')),''].join('\n');
}

// Run only on an explicit acceptance report, never infer a pass from missing fields.
export function audit(report,row,expected){
  const errors = [];
  const check=(id,test,why)=>{if(!test)errors.push(id+' '+why)};
  const list=a=>Array.isArray(a)?a:[];
  const all=(a,f)=>list(a).length>0 && a.every(f);
  check('G106',sha.test(expected)&&report.revision===expected && report.id===row.id && report.route===row.route && report.role===row.role,'identitet ekrana ili SHA');
  const views=list(report.views);
  check('G87',all(views,v=>link(v.pair)&&v.approved===true && text(v.review)),'parovi i odluke');
  check('G88',all(views,v=>all(v.metrics,m=>text(m.name)&&valid(m.actual)&&valid(m.target)&&Math.abs(m.actual-m.target)<=1)),'dimenzije');
  check('G89',[320,390,820,1024,1440,1920].every(w=>['dark','light'].every(t=>views.some(v=>v.width===w&&v.theme===t))) && all(views,v=>valid(v.overflow)&&v.overflow<=1),'širine i teme');
  check('G90',all(report.components,c=>text(c.path)&&text(c.owner)&&c.reused===true),'zajedničke komponente');
  for(const [id,k] of [['G91','shift'],['G92','drift']])check(id,all(views,v=>valid(v[k])&&v[k]<=1),k);
  const a=list(report.actions);
  check('G93',all(a,x=>text(x.id)&&text(x.expected)&&x.expected===x.actual&&link(x.proof))&&unique(a.map(x=>x.id))&&all(report.controls,k=>a.some(x=>x.id===k)),'kontrole bez provjere');
  const states=['initial','loading','empty','error','long','open','return','offline'];
  check('G94',states.every(k=>link(report.states?.[k])),'stanja');
  check('G95',all(report.returns,x=>['focus','scroll','filter','query','selection'].every(k=>Object.hasOwn(x.before,k)&&x.before[k]===x.after[k])),'povratak');
  check('G96',all(a,x=>['device','temporary','server'].includes(x.storage)&&text(x.afterLogout)&&text(x.otherSession)),'pohrana');
  check('G97',Array.isArray(report.bugs)&&report.bugs.every(b=>text(b.id)&&link(b.test)),'regresije');
  check('G98',all(report.timings,m=>text(m.name)&&valid(m.p95)&&m.samples>=20&&m.budget>0&&Number.isFinite(m.budget)&&m.p95<=m.budget),'p95 ili broj mjerenja');
  check('G99',['types','lint','tokens','accessibility','related','integration'].every(k=>link(report.local?.[k])),'lokalne provjere');
  check('G100',text(report.fixture)&&all(views,v=>v.fixture===report.fixture&&v.referenceFixture===report.fixture),'različiti podaci');
  check('G101',all(report.components,c=>all(c.consumers,id=>catalog.some(x=>x.id===id)&&link(report.regressions?.[id]))),'utjecaj');
  check('G102',report.completeCI===true&&list(report.jobs).some(j=>j.result==='success')&&all(report.jobs,j=>j.result==='success'||(j.result==='skipped'&&text(j.reason))),'CI');
  for(const j of list(report.jobs))if(!['success','skipped'].includes(j.result))errors.push('G102 '+j.name+' '+j.result);
  check('G103',text(report.method)&&text(report.costNote),'izvršenje');
  check('G104',Array.isArray(report.decisions)&&report.decisions.every(d=>rules.includes(d.rule)&&link(d.test)&&link(d.plan)),'odluke');
  check('G105',sha.test(report.main)&&link(report.postMerge)&&report.deployed===report.main&&link(report.liveCheck),'main ili objava');
  const surfaces=new Map(a.filter(x=>x.opens===true).map(x=>[x.id,x]));
  function rooted(x) {
    const seen=new Set();
    while(x && !seen.has(x.id)){
      seen.add(x.id);
      if(x.parent===null)return true;
      x=surfaces.get(x.parent);
    }
    return false;
  }
  check('G107',link(report.inventory)&&all(a,x=>typeof x.opens==='boolean'),'inventar otvaranja');
  for(const x of surfaces.values()){
    const shots=list(x.captures);
    check('G107',rooted(x)&&list(report.returns).some(r=>r.id===x.id),'putanja i povratak '+x.id);
    check('G107',all(shots,s=>link(s.pair)&&link(s.back)&&text(s.review)&&s.approved===true)
      && all(views,v=>shots.some(s=>s.width===v.width&&s.theme===v.theme)),'otvoreno stanje '+x.id);
  }
  return errors;
}

export function run(args){
  validate();
  const docs=read('README.md');
  for (const id of rules)assert.equal(docs.split('### '+id+' ').length,2,id);
  if(args[0]==='--import'){
    assert(args.length===3,'Navedi JSON zapisa i očekivani WEB SHA');
    const item=JSON.parse(readFileSync(args[1],'utf8'));
    assert.equal(item.revision,args[2],'Pogrešna revizija dokaza');
    const next=history.filter(r=>key(r)!==key(item)).concat(item);
    validate(catalog,next);
    history.splice(0,history.length,...next);
    writeFileSync(new URL('evidence.json',root),JSON.stringify(history,null,2)+'\n');
  }
  if(['--write','--import'].includes(args[0]))writeFileSync(new URL('REGISTAR.md',root),markdown());
  assert(read('REGISTAR.md')===markdown(),'Ponovno generiraj REGISTAR.md');
  if(args[1]==='--pilot'){
    assert(['S001','student/moji-zadaci','/student/moji-zadaci'].includes(args[0]),'Nema prilagodnika za odabrani ekran');
    const tool = new URL('./screen-pilot.py',import.meta.url);
    const child=spawnSync(process.env.PYTHON || 'python3',[fileURLToPath(tool),...args.slice(2)],{stdio:'inherit'});
    if(child.error)throw child.error;
    process.exitCode=child.status??1;
    return;
  }
  const data=register();
  if(!args.length||['--write','--import'].includes(args[0]))return console.log(catalog.length+' ruta, '+data.length+' konteksta. Provjerena evidencija.');
  const rows=data.filter(x=>x.id===args[0]||x.route==='/'+args[0].replace(/^\//,''));
  assert(rows.length,'Nepoznat ekran');
  if(args.length===1)return console.log(JSON.stringify(rows.map(x=>({role:x.role,id:x.id,route:x.route,scenario:x.scenario,scope:x.record?.scope,revision:x.record?.revision,status:Object.fromEntries(stages.map((k,i)=>[k,x.states[i]]))})),null,2));
  assert(args.length===3,'Očekujem ID, izvješće i SHA');
  const report=JSON.parse(readFileSync(args[1],'utf8'));
  const row=rows.find(x=>x.role===report.role);
  assert(row,'Nepoznata uloga');
  const errors=audit(report,row,args[2]);
  if(errors.length){console.error(errors.join('\n'));process.exitCode=1}
  else console.log('Izvješće zadovoljava pravila. Provjeri sadržaj povezanih dokaza.');
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url)run(process.argv.slice(2));
