// Runs in a WEB checkout. No network writes. CI collection uses read-only gh api.
import {spawnSync} from 'node:child_process';
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {validate,catalog} from './ductura-verify.mjs';

export function impacts(mapping,paths){
  return Object.entries(mapping).filter(([file])=>paths.some(p=>p===file||p.startsWith(file+'/')))
    .flatMap(([path,ids])=>ids.map(id=>{
      if(!catalog.some(s=>s.id===id))throw Error('Nepoznat potrošač '+id);
      return {path,id};
    }));
}
export function normalize(jobs){
  return jobs.map(j=>({name:j.name,result:j.conclusion??j.status,
    failedSteps:(j.steps??[]).filter(s=>s.conclusion==='failure').map(s=>s.name),url:j.html_url}));
}
function gh(path){
  const r=spawnSync('gh',['api',path],{encoding:'utf8',maxBuffer:32*1024*1024});
  if(r.status!==0)throw Error('Nedostupan GitHub API '+path);
  return JSON.parse(r.stdout);
}
export function collect(repo,id,fetch=gh){
  if(!/^ductura\/[a-zA-Z0-9._-]+$/.test(repo)||!/^\d+$/.test(id))throw Error('repo/run');
  const base='repos/'+repo+'/actions/runs/'+id;
  const run=fetch(base);
  const jobs=[];
  for(let page=1; ;page++){
    const data=fetch(base+'/attempts/'+run.run_attempt+'/jobs?per_page=100&page='+page);
    jobs.push(...data.jobs);
    if(jobs.length>=data.total_count)break;
    if(!data.jobs.length)throw Error('Nepotpun CI');
  }
  return {revision:run.head_sha,attempt:run.run_attempt,
    completeCI:jobs.length>0&&run.status==='completed'&&run.conclusion==='success'&&jobs.every(j=>j.status==='completed'),
    jobs:normalize(jobs)};
}
export function preflight(dir,files,invoke=spawnSync){
  const tests=[
    ['tekst:lint'],['mrtvi-kod'],['typecheck:brzo'],
    ['--dir','packages/app','exec','vitest','run','no-direct-api','no-middle-dot','font-scale','e2e-theme-guard'],
    ['--dir','src/client','exec','vitest','run','device-forget'],
    ['--dir','packages/app','exec','vitest','related','--run',...files.map(f=>resolve(dir,f))]
  ];
  if(!files.length||files.some(f=>!f||f.startsWith('-')||f.includes('..')||f.startsWith('/')))throw Error('Navedi izmijenjene WEB datoteke');
  return tests.map(args=>{
    const r=invoke('pnpm',args,{cwd:resolve(dir),stdio:'inherit',timeout:1200000});
    return {command:['pnpm',...args],ok:r.status===0};
  });
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  validate();
  const [mode,source,...rest]=process.argv.slice(2);
  if(mode==='ci'){
    const report=collect(source,rest[0]);
    console.log(JSON.stringify(report,null,2));
    if(!report.completeCI)process.exitCode=1;
  }else if(mode==='local'){
    const checks=preflight(source,rest);
    console.log(JSON.stringify(checks));
    if(checks.some(x=>!x.ok))process.exitCode=1;
  }else if(mode==='impact'){
    const mapping=JSON.parse(readFileSync(source,'utf8'));
    const matches=impacts(mapping,rest);
    const unknown=rest.filter(p=>!matches.some(x=>p===x.path||p.startsWith(x.path+'/')));
    console.log(JSON.stringify({matches,unknown},null,2));
    if(!rest.length||unknown.length)process.exitCode=1;
  }else throw Error('local | ci | impact');
}
