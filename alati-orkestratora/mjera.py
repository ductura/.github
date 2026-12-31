import json,subprocess,datetime as d,collections,statistics as s
def gh(p):
    r=subprocess.run(['gh','api',p],capture_output=True,text=True); return json.loads(r.stdout) if r.stdout else {}
T=lambda x:d.datetime.fromisoformat(x.replace('Z','+00:00'))
now=d.datetime.now(d.timezone.utc)
for repo in ('ductura/Institution_front_web_chrome','ductura/Institution_server'):
    merged=[]
    for p in (1,2,3):
        merged+=[x for x in gh(f'repos/{repo}/pulls?state=closed&sort=updated&direction=desc&per_page=100&page={p}') if x.get('merged_at') and now-T(x['merged_at'])<d.timedelta(hours=24)]
    ages=[(T(x['merged_at'])-T(x['created_at'])).total_seconds()/3600 for x in merged]
    print(repo,'spojeno 24h',len(merged),'medijan sati do spajanja',round(s.median(ages),1) if ages else None)
    runs=[]
    for p in (1,2,3): runs+=[r for r in gh(f'repos/{repo}/actions/runs?per_page=100&page={p}').get('workflow_runs',[])]
    c=collections.Counter((r['name'],r['conclusion'] or r['status']) for r in runs)
    print(' raspon',runs[-1]['created_at'],runs[0]['created_at']); print(' ',c.most_common(16))
    full=[r for r in runs if r['name']=='CI' and r['conclusion'] in('success','failure')]
    rows=[]
    for r in full[:14]:
        J=gh(f"repos/{repo}/actions/runs/{r['id']}/jobs?per_page=100").get('jobs',[])
        J=[j for j in J if j['conclusion'] not in('skipped',None) and j.get('started_at') and j.get('completed_at')]
        if len(J)<15: continue
        q=[(T(j['started_at'])-T(j['created_at'])).total_seconds()/60 for j in J]; w=[(T(j['completed_at'])-T(j['started_at'])).total_seconds()/60 for j in J]
        rows.append(r['id']); top=sorted(zip(w,[j['name'] for j in J]),reverse=True)[:4]
        print('  ',r['id'],r['head_branch'][:26],r['conclusion'],'poslova',len(J),'zbroj min',round(sum(w)),'cekanje medijan',round(s.median(q),1),'max',round(max(q)),'najdulji',[(round(a,1),b[:28]) for a,b in top],'ukupno',round((max(T(j['completed_at']) for j in J)-min(T(j['created_at']) for j in J)).total_seconds()/60))
