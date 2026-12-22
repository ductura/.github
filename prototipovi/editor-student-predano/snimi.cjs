const {chromium}=require(process.argv[2]);const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'dist'),out=path.join(__dirname,'snimke');fs.mkdirSync(out,{recursive:true});
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);r.end();}else{r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});r.end(b);}})});
const zabranjeno=/Pročitano|Bilješk|bilješk|Prikaz studenta|nacrt|Nacrt|Mentorski|Izmišljen|·/;
let lose=0;const bad=(...a)=>{lose++;console.log('LOSE',...a)};
srv.listen(0,'127.0.0.1',async()=>{const base='http://127.0.0.1:'+srv.address().port+'/predaja/student.html?stanje=';const b=await chromium.launch();
const open=async(s,w,t)=>{const c=await b.newContext({viewport:{width:w,height:w>1000?900:860},deviceScaleFactor:w>1000?1:2,reducedMotion:'reduce'});const p=await c.newPage();
 p.on('pageerror',e=>bad(s,w,t,'greska',e.message));p.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))bad(s,w,'http',r.status(),r.url())});
 await p.addInitScript(x=>localStorage.setItem('ductura.final-look',JSON.stringify({theme:x})),t);await p.goto(base+s);await p.waitForTimeout(500);return p};
const provjeri=async(p,n)=>{const v=await p.evaluate(()=>({t:document.body.innerText+[...document.querySelectorAll('[aria-label],[title]')].map(e=>' '+(e.getAttribute('aria-label')||'')+(e.title||'')).join(''),x:document.documentElement.scrollWidth-innerWidth}));
 const m=v.t.match(zabranjeno);if(m)bad(n,'tekst',v.t.slice(Math.max(0,m.index-40),m.index+40).replace(/\n/g,' '));if(v.x>0)bad(n,'sirina',v.x)};
for(const s of ['ceka','osvrt','dorada'])for(const w of [1440,1250,1050,400])for(const t of ['dark','light']){const p=await open(s,w,t);const n=`${s}-${w}-${t}`;await provjeri(p,n);await p.mouse.move(1,1);await p.screenshot({path:path.join(out,n+'.png')});
 if(w===400){await p.locator('#pocket button').filter({hasText:s==='ceka'?'Predaja':s==='osvrt'?'Osvrt':'Dorada'}).click();await p.waitForTimeout(200);await provjeri(p,n+'-ladica');await p.screenshot({path:path.join(out,n+'-ladica.png')})}
 await p.context().close()}
// funkcije
const p=await open('ceka',1440,'dark');
await p.locator('.fr-side-tabs button').filter({hasText:'Komentari'}).click();await provjeri(p,'komentari');
await p.locator('#rail [data-act="odgovori:2"]').click();const ta=p.locator('#rail textarea');if(!await p.locator('#rail [data-act="salji:2"]').isDisabled())bad('prazan odgovor se moze poslati');
await ta.fill('Uskladit ću pitanje s anketom.');await p.screenshot({path:path.join(out,'komentari-odgovor-1440-dark.png')});
await p.locator('#rail [data-act="salji:2"]').click();if(!(await p.locator('#rail [data-kom="2"]').innerText()).includes('Uskladit ću pitanje'))bad('odgovor se ne vidi');
await p.locator('#rail [data-act="remark:2"]').first().click();await p.waitForTimeout(200);if(!await p.locator('mark.fr-hit').count())bad('skok na komentar');
await p.locator('.fr-pin').first().click();await provjeri(p,'prozor komentara');await p.locator('#popup .fr-dtop button').click();
for(const v of ['diff','receipt']){await p.locator(`#mast nav [data-act="view:${v}"]`).click();await p.waitForTimeout(150);await provjeri(p,v);await p.screenshot({path:path.join(out,v+'-1440-dark.png')})}
for(const a of ['exports','menu']){await p.locator(`[data-act="${a}"]:visible`).first().click();await provjeri(p,a);await p.locator('#popup .fr-dtop button').click()}
await p.keyboard.press('Control+k');await p.fill('#query','anketi');if(!await p.locator('[data-act^="result:"]').count())bad('pretraga');await provjeri(p,'pretraga');await p.locator('#popup .fr-dtop button').click();
await p.locator('[data-act="view:read"]:visible').first().click();
await p.evaluate(()=>{const n=document.querySelector('[data-p] ').firstChild,r=document.createRange();r.setStart(n,0);r.setEnd(n,20);getSelection().addRange(r)});await p.waitForTimeout(400);if(await p.locator('#float').isVisible())bad('oznacavanje nudi biljesku');
const q=await open('dorada',1440,'dark');if(await q.locator('.st-stavka').count()!==4)bad('broj izmjena',await q.locator('.st-stavka').count());
await q.locator('.st-stavka').first().click();if(!await q.locator('mark.fr-hit').count())bad('skok iz dorade');await q.locator('#mast [data-act="nastavi"]').click();await provjeri(q,'nastavi');if(!await q.locator('#popup').isVisible())bad('nastavi');
const o=await open('osvrt',1440,'dark');await o.locator('[data-act="osvrt:1"]').first().click();if(!await o.locator('mark.fr-hit').count())bad('skok iz osvrta');
console.log('gotovo, lose:',lose);await b.close();srv.close()});
