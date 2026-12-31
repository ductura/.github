import json,subprocess,re,sys
from concurrent.futures import ThreadPoolExecutor
def g(p): return json.loads(subprocess.run(['gh','api',p],capture_output=True,text=True).stdout)
R={'web':'ductura/Institution_front_web_chrome','srv':'ductura/Institution_server','hub':'ductura/.github'}
def f(a):
    s,r,p=a; h=p['head']['sha']
    c=[]
    for i in (1,2):
        q=g(f"repos/{r}/issues/{p['number']}/comments?per_page=100&page={i}"); c+=q
        if len(q)<100: break
    v=[(re.search(r'Presuda: *(ODOBRENO|TRAŽI IZMJENE)',x['body']),x['body']) for x in c]
    v=[(m.group(1),h in b) for m,b in v if m]
    if v and v[-1][1]: return None
    return f"{s}#{p['number']} {h[:9]} {'staro '+v[-1][0] if v else 'bez presude'} | {p['title'][:90]}"
J=[];N=[]
for s,r in R.items():
    for i in (1,2):
        q=g(f'repos/{r}/pulls?state=open&per_page=100&page={i}')
        J+=[(s,r,p) for p in q if re.search(r'Spremno za pregled: *da',p['body'] or '',re.I)]
        N+=[(s,r,p) for p in q if not re.search(r'Spremno za pregled: *da',p['body'] or '',re.I) and not re.search('dependabot|vlak',p['head']['ref'])]
        if len(q)<100: break
with ThreadPoolExecutor(8) as e: print('\n'.join(x for x in e.map(f,J) if x))

with ThreadPoolExecutor(8) as e:
    n=[x for x in e.map(f,N) if x]
print('\n== BEZ OZNAKE SPREMNO, a nema presude:'); print('\n'.join(n))
