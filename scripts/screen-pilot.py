"""S001: run or collect WEB CI and compare private references without uploading them."""
import argparse
import hashlib
from datetime import datetime, timedelta
import json
import re
import runpy
import subprocess
import tempfile
import time
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = 'ductura/Institution_front_web_chrome'
BASE = 'https://github.com/' + REPO
WIDTHS = (320,390,600,601,640,641,768,820,899,900,1024,1180,1210,1211,1366,1440,1920)
MODES = {'Popis':'popis','Mreža':'mreza'}
THEMES = {'dark':'','light':'light-'}
SHA = re.compile('[a-f0-9]{40}')


def require(ok, message):
    if not ok:
        raise ValueError(message)


def gh(*args):
    return subprocess.check_output(['gh', *args], text=True).strip()


def api(path):
    return json.loads(gh('api', 'repos/' + REPO + '/' + path))


def trigger(ref, sha):
    require(re.fullmatch(r'[a-zA-Z0-9][a-zA-Z0-9_./-]*',ref), 'Neispravna grana')
    require(api('commits/'+ref)['sha']==sha, 'Grana je promijenjena')
    query='actions/workflows/ci.yml/runs?event=workflow_dispatch&head_sha='+sha
    known={r['id'] for r in api(query)['workflow_runs']}
    gh('workflow','run','ci.yml','--repo',REPO,'--ref',ref)
    for _ in range(24):
        runs=[r for r in api(query)['workflow_runs'] if r['head_branch']==ref and r['id'] not in known]
        if runs:
            require(len(runs)==1,'Više pokretanja. Navedi --run')
            return runs[0]['id']
        time.sleep(5)
    raise RuntimeError('Pokretanje nije pronađeno. Provjeri Actions prije ponavljanja.')


def validate_jobs(jobs):
    parts=[j for j in jobs if j['name'].startswith('sistem / sistem (')]
    n=len(parts)
    require(n>=3 and {j['name'] for j in parts}=={f'sistem / sistem ({i}/{n})' for i in range(1,n+1)}
            and all(j['result']=='success' for j in parts),'Nisu prošli svi sistemski dijelovi')


def acquire(args, folder):
    run_id=args.run or trigger(args.dispatch,args.sha)
    path='actions/runs/'+str(run_id)
    deadline=time.monotonic()+7200
    while True:
        require(time.monotonic()<deadline,'CI traje duže od dva sata. Nastavi uz --run '+str(run_id))
        run=api(path)
        require(run['head_sha']==args.sha and run['path'].split('@')[0]=='.github/workflows/ci.yml','Pogrešan CI ili SHA')
        if run['status']=='completed':
            break
        time.sleep(30)
    summary=subprocess.run(['node',str(HERE/'ductura-checks.mjs'),'ci',REPO,str(run_id)],
                           capture_output=True,text=True)
    (folder/'ci.json').write_text(summary.stdout)
    require(run['conclusion']=='success' and summary.returncode==0,
            'CI nije prošao. Pregledaj ci.json i '+run['html_url'])
    require(json.loads(summary.stdout)['revision']==args.sha,'Nepodudarna revizija')
    jobs=json.loads(summary.stdout)['jobs']
    require(any(j['name']=='ci-ok' and j['result']=='success' for j in jobs),'Nema zelenog ci-ok')
    validate_jobs(jobs)
    artifacts=[]
    for page in range(1,101):
        batch=api(path+'/artifacts?per_page=100&page='+str(page))
        artifacts.extend(batch['artifacts'])
        if len(artifacts)>=batch['total_count']:
            break
    for a in artifacts:
        if not re.fullmatch('sistem-[0-9]+',a['name']) or a['expired']:
            continue
        dest=folder/(str(a['id'])+'.zip')
        with dest.open('wb') as fp:
            subprocess.run(['gh','api','repos/'+REPO+'/actions/artifacts/'+str(a['id'])+'/zip'],
                           stdout=fp,check=True)
        require(a.get('digest'),'Nema sažetka arhive')
        require('sha256:'+hashlib.sha256(dest.read_bytes()).hexdigest()==a['digest'],'Sažetak arhive')
        with zipfile.ZipFile(dest) as z:
            if any(n.endswith('/S001.json') for n in z.namelist()):
                return dest,run_id,a['id']
    raise RuntimeError('Nema S001.json u sistemskim dokazima')


def validate(data,run,tested):
    require(data['screen']=='S001' and data['role']=='Student' and str(data['run'])==str(run),'Pogrešan dokaz')
    require(all(SHA.fullmatch(data[k]) for k in ('web','server','preloader')),'Nepotpun stog')
    require([data[k] for k in ('conflict','withdrawn','decision','recovered','removed')]==[409,200,200,1,200],
            'Nepotvrđen sukob, oporavak ili odluka')
    require(data['web']==tested,'Pogrešan testirani SHA')
    expected={(w,t,m) for w in WIDTHS for t in THEMES for m in MODES}
    for v in data['views']:
        w,t,m=v['width'],v['theme'],v['mode']
        require((w,t,m) in expected,'Dvostruka ili nenajavljena snimka')
        expected.remove((w,t,m))
        name=THEMES[t]+MODES[m]+'-'+str(w)+'.png'
        require(v['file']=='zadaci-'+name and 0<=v['overflow']<=1,'Preljev ili kriva snimka')
        require(len(v['heights'])==2 and min(v['heights'])>0,'Nedostaju zadaci')
        if w in (390,820) and m=='Popis':
            require(all(abs(h-52)<=1 for h in v['heights']),'Visina retka odstupa od uzora')
    require(not expected,'Nedostaju snimke')


def unpack(archive, run, web, tested):
    from PIL import Image
    web.mkdir()
    with zipfile.ZipFile(archive) as z:
        names=[n for n in z.namelist() if n.endswith('/S001.json') and 'zz-moji-zadaci' in n]
        require(len(names)==1 and z.getinfo(names[0]).file_size<100000,'Nedostaje jednoznačan dokaz')
        data=json.loads(z.read(names[0]))
        validate(data,run,tested)
        for v in data['views']:
            w=v['width']
            name=v['file'].removeprefix('zadaci-')
            entry=names[0].rsplit('/',1)[0]+'/'+v['file']
            require(z.namelist().count(entry)==1 and z.getinfo(entry).file_size<8000000,'Neispravna snimka')
            (web/name).write_bytes(z.read(entry))
            with Image.open(web/name) as image:
                require(image.format=='PNG' and image.size==(w,v['height']),'Dimenzije snimke')
                image.verify()
    return data


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--sha',required=True)
    source=parser.add_mutually_exclusive_group(required=True)
    source.add_argument('--run',type=int)
    source.add_argument('--dispatch')
    parser.add_argument('--archive',type=Path)
    parser.add_argument('--tested',help='SHA testnog spoja za lokalnu arhivu')
    parser.add_argument('--prototype',required=True)
    target=parser.add_mutually_exclusive_group(required=True)
    target.add_argument('--prepare',action='store_true')
    target.add_argument('--reference',type=Path)
    parser.add_argument('--out',type=Path,required=True)
    args=parser.parse_args()
    require(SHA.fullmatch(args.sha),'Navedi puni WEB SHA')
    require(args.run is None or args.run>0,'Neispravan broj pokretanja')
    require(not args.archive or args.run,'Lokalna arhiva traži --run')
    require(SHA.fullmatch(args.prototype),'Navedi puni SHA prototipa')
    require(not args.tested or args.archive,'--tested vrijedi samo za arhivu')
    out=args.out.resolve()
    out.mkdir(mode=0o700,parents=True,exist_ok=False)
    with tempfile.TemporaryDirectory() as tmp:
        if args.archive:
            archive,run,artifact=args.archive,args.run,None
        else:
            archive,run,artifact=acquire(args,out)
        web=Path(tmp)/'web'
        tested=args.tested or args.sha
        if artifact:
            meta=api('actions/runs/'+str(run))
            if meta['event']=='pull_request':
                with zipfile.ZipFile(archive) as z:
                    manifest=next(n for n in z.namelist() if n.endswith('/S001.json'))
                    require(z.getinfo(manifest).file_size<100000,'Prevelik dokaz')
                    tested=json.loads(z.read(manifest))['web']
                require(SHA.fullmatch(tested),'Neispravna revizija')
                if tested!=args.sha:
                    parents=api('commits/'+tested)['parents']
                    require(len(parents)==2 and parents[1]['sha']==args.sha,'Nepovezan testni spoj')
        data=unpack(archive,run,web,tested)
        f=data['fixture']
        require(re.fullmatch('Kolegij [a-f0-9]{8}',f['courseName']) and
                re.fullmatch('Ogledni zadatak [a-f0-9]{8}',f['title']),'Pogrešan ogledni primjer')
        initial=(datetime.fromisoformat(f['extendedDue'].replace('Z','+00:00'))-timedelta(days=2)).isoformat()
        tasks=[dict(title='Analiza izvora',kind='obavijest',course=f['courseName'],dueAt=f['noticeDue'],
                    originalDueAt=f['noticeDue'],typeLabel='Kratki rad'),
               dict(title=f['title'],kind='rad',course=f['courseName'],dueAt=f['extendedDue'],
                    originalDueAt=initial,extended=True,feedback='none',words=6,typeLabel='Kratki rad')]
        (out/'fixture.json').write_text(json.dumps(tasks,indent=2,ensure_ascii=False)+'\n')
        if args.prepare:
            print(out/'fixture.json',run)
            return
        compare=runpy.run_path(str(HERE/'screen-measure.py'))['compare']
        require(json.loads((args.reference.parent/'fixture.json').read_text())==tasks,
                'Reference imaju različite ogledne podatke')
        pairs=compare(args.reference,web)
        report=dict(screen='S001',role='Student',revision=args.sha,ciVerified=bool(artifact),
                    ci=BASE+'/actions/runs/'+str(run),artifact=artifact,
                    archiveSHA256=hashlib.sha256(archive.read_bytes()).hexdigest(),
                    measured=data,pairs=pairs,review='u provjeri')
        (out/'report.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
        ci=report['ci']
        proof=ci+'/artifacts/'+str(artifact) if artifact else ci
        source=BASE+'/blob/'+args.sha+'/e2e/sistem/zz-moji-zadaci.sistem.ts#L'
        checks=[proof]+[source+str(line) for line in (111,246,249,307,280)]+[ci]
        candidate=dict(id='S001',route='/student/moji-zadaci',role='Student',source=ci,
                       revision=args.sha,prototype=args.prototype,server=data['server'],tested=tested,
                       preloader=data['preloader'],archiveSHA256=report['archiveSHA256'],checks=checks,
                       scope='Popis i Mreža, 17 širina, dvije teme, dva zadatka u Chromiumu.',
                       review='u provjeri',pairs=pairs,status={})
        for stage in ('design','web','server','database','qa'):
            passed=bool(artifact) and stage in ('server','database')
            candidate['status'][stage]=dict(state='prošlo' if passed else 'u provjeri',proof=proof,
                reason='Sistemski CI s PostgreSQL-om' if passed else 'Pregledaj dokaze i odstupanja')
        (out/'candidate.json').write_text(json.dumps(candidate,indent=2,ensure_ascii=False)+'\n')
        rows=['# Moji zadaci · S001','',report['ci'],'','WEB '+args.sha,
              '','Potrebna je odluka o razlikama. Izvještaj ne upisuje prihvat ni produkciju.',
              '', '| Snimka | Različiti pikseli | Udio |','|---|---:|---:|']
        for p in pairs:
            rows.append('| {} | {} | {:.2%} |'.format(p['file'],p['different'],p['different']/(p['height']*p['width'])))
        (out/'report.md').write_text('\n'.join(rows)+'\n')
        print(out/'report.md')
        if any(p['different'] for p in pairs):
            raise SystemExit(2)


if __name__=='__main__':
    main()
