# PR koji nije nacrt, nije vlak i nema ODOBRENO na trenutnoj glavi trosi punu provjeru: natrag u nacrt
import json,subprocess,re,sys
def g(*a): return subprocess.run(['gh','api',*a],capture_output=True,text=True)
for r in ('ductura/Institution_front_web_chrome',):
    P=[]
    for i in (1,2): P+=json.loads(g(f'repos/{r}/pulls?state=open&per_page=100&page={i}').stdout)
    for p in P:
        if p['draft'] or re.search('vlak|dependabot',p['head']['ref']) or 'VLAK' in p['title']: continue
        c=json.loads(g(f"repos/{r}/issues/{p['number']}/comments?per_page=100").stdout)
        ok=any('ODOBRENO' in x['body'] and p['head']['sha'] in x['body'] for x in c)
        a='ostaje (odobren)' if ok else 'ZA NACRT'
        if not ok and '--da' in sys.argv: a+=' '+str(g('-X','POST',f"repos/{r}/pulls/{p['number']}/ccr/convert_to_draft").returncode)
        print(r[8:19],p['number'],p['head']['ref'],a,p['user']['login'][:3],p['title'][:60])
