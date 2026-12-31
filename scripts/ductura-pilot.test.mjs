import test from 'node:test';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';

const sample = `
import runpy
p=runpy.run_path("scripts/screen-pilot.py")
sha='a'*40
views=[dict(mode=m,theme=t,width=w,heights=[52,52],overflow=0,
            file=f'zadaci-{prefix}{slug}-{w}.png')
       for m,slug in p['MODES'].items() for t,prefix in p['THEMES'].items() for w in p['WIDTHS']]
assert len(views)==68
d=dict(screen='S001',role='Student',web=sha,server=sha,preloader=sha,run='7',
       conflict=409,withdrawn=200,decision=200,recovered=1,removed=200,views=views)
p.get('validate')(d,7,sha)
`;
for(const mutation of [
  'views.pop()', 'views.append(views[0])', 'views[0].update(overflow=5)',
  'views[1].update(heights=[40,52])', 'views[7].update(heights=[52,63])',
  "d.update(web='b'*40)", 'd.update(run=8)', 'd.update(recovered=2)',
  'd.update(conflict=200)', 'd.update(decision=403)', 'd.update(withdrawn=500)',
  "d.update(role='Nastavnik')", "views[0].update(file='drugo.png')"
]){
  test('S001 odbija promjenu dokaza '+mutation,()=>{
    const r=spawnSync(process.env.PYTHON || 'python3',['-B','-c',sample+mutation+`
try:
    p.get('validate')(d,7,sha)
except ValueError:
    pass
else:
    raise AssertionError("Prihvaćen neispravan dokaz")
`],{encoding:'utf8',cwd:new URL('../',import.meta.url)});
    assert.equal(r.status,0,r.stderr);
  });
}

test('S001 mapira zajedničke kontrole na potrošače iz kataloga',async()=>{
  const {readFileSync}=await import('node:fs');
  const {impacts}=await import('./ductura-checks.mjs');
  const mapping=JSON.parse(readFileSync(new URL('../docs/plan/ekrani/impact.json',import.meta.url)));
  const matches=impacts(mapping,Object.keys(mapping));
  for(const id of ['S001','S003','S004','S037','S113','S114']){
    assert(matches.some(x=>x.path.endsWith('/Desk.tsx')&&x.id===id));
  }
});

test('CI prihvaća potpune podjele stoga i odbija izostavljen ili neuspješan dio',()=>{
  const r=spawnSync(process.env.PYTHON || 'python3',['-B','-c',sample+`
for n in (3,4):
    jobs=[dict(name=f'sistem / sistem ({i}/{n})',result='success') for i in range(1,n+1)]
    p.get('validate_jobs')(jobs)
    for partial in (jobs[:-1],jobs+[jobs[0]],jobs[:-1]+[dict(jobs[-1],result='failure')]):
        try:
            p.get('validate_jobs')(partial)
        except ValueError:
            continue
        raise AssertionError('Nepotpuna provjera')
`],{encoding:'utf8',cwd:new URL('../',import.meta.url)});
  assert.equal(r.status,0,r.stderr);
});
