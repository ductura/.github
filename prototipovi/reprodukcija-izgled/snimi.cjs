// node snimi.cjs <putanja do @playwright/test> [putanja do axe.min.js]: snimke i provjere rada
const {chromium}=require(process.argv[2]),path=require('path'),fs=require('fs'),axe=process.argv[3];
const out=path.join(__dirname,'snimke');fs.mkdirSync(out,{recursive:true});
let lose=0;const bad=(...a)=>{lose++;console.log('LOSE',...a)};
const url='file:///'+path.join(__dirname,'reprodukcija.html').replace(/\\/g,'/');
(async()=>{const b=await chromium.launch();
const open=async(w,t,n=31,v=w>1000?900:844)=>{const c=await b.newContext({viewport:{width:w,height:v},deviceScaleFactor:w>1000?1:2,colorScheme:t});const p=await c.newPage();p.on('pageerror',e=>bad(w,t,e.message));p.on('console',m=>m.type()==='error'&&bad(m.text()));await p.goto(url+'?promjena='+n);await p.evaluate(()=>document.fonts.ready);return p};
const provjeri=async(p,n)=>{const v=await p.evaluate(()=>({t:document.body.innerText,x:document.documentElement.scrollWidth-innerWidth,m:[...document.querySelectorAll('button,input')].filter(e=>e.offsetParent&&!e.closest('.rijeci')&&e.type!=='checkbox').map(e=>[e.id||e.className,e.getBoundingClientRect()]).filter(([,r])=>r.right>innerWidth+1||r.left<-1||r.width<24||r.height<24).map(([i,r])=>i+' '+Math.round(r.width)+'x'+Math.round(r.height)),bez:[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&!(e.getAttribute('aria-label')||e.innerText.trim())).length}));
 if(/·|undefined|\bNaN\b|[Ii]zmišljen/.test(v.t))bad(n,'tekst');if(v.x>0)bad(n,'sirina',v.x);if(v.m.length)bad(n,'gumbi',v.m.join(', '));if(v.bez)bad(n,'gumb bez imena',v.bez);
 if(axe){await p.addScriptTag({path:axe});const r=await p.evaluate(()=>axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}));for(const x of r.violations)bad(n,'axe',x.id,x.nodes.length,x.nodes[0].html.slice(0,110),(x.nodes[0].any[0]||{}).message||'')}};
const slika=(p,n)=>p.screenshot({path:path.join(out,n+'.png')});
for(const w of [1440,1250,1050,400])for(const t of ['light','dark']){const p=await open(w,t);await provjeri(p,`${w}-${t}`);await slika(p,`${w}-${t}`);
 if(w===400){await p.click('#mob');await provjeri(p,'ladica');await slika(p,`400-${t}-tijek`);await p.keyboard.press('Escape');if(await p.locator('#tijek').isVisible())bad('ladica ostaje')}
 if(w===1440||w===400){await p.click('[data-w=postavke]');await provjeri(p,'postavke '+w+t);await slika(p,`${w}-${t}-postavke`);
  if(w===400){await p.click('[data-r=staze]');await provjeri(p,'staze');await slika(p,`400-${t}-sesije`)}}
 await p.context().close()}
const p=await open(1440,'light');
await p.click('#sesg');await provjeri(p,'sesije');await slika(p,'1440-light-sesije');await p.click('#sesg');
await p.click('#uspor');await provjeri(p,'usporedba');await slika(p,'1440-light-usporedba');{const r=await p.evaluate(()=>{const[a,b]=document.querySelectorAll('.papir');return[...a.querySelectorAll('[data-red]')].filter(x=>Math.abs(x.getBoundingClientRect().top-b.querySelector(`[data-red="${x.dataset.red}"]`).getBoundingClientRect().top)>1).length});if(r)bad('usporedba nije poravnata',r)}await p.click('#uspor');
for(const t of ['rijeci','sesije','oznake']){await p.click('#t-'+t);await provjeri(p,t)}await p.click('#t-promjene');await p.focus('#list');
const broj=()=>p.locator('#broj').innerText();const a=await broj();
await p.keyboard.press('ArrowRight');if(await broj()===a)bad('strelica');
await p.click('#igraj');await p.waitForTimeout(500);if(await p.getAttribute('#igraj','aria-label')!=='Zaustavi')bad('igra');await p.waitForTimeout(3500);const c=await broj();if(c===a)bad('igra ne napreduje');await p.click('#igraj');const z=await broj();await p.waitForTimeout(900);if(await broj()!==z)bad('ne staje');
await p.click('#zad');const kraj=await p.locator('#par').innerText();for(const x of await p.evaluate(()=>SAMPLE.chapters.flatMap(c=>c.blocks.map(b=>b[3])).filter(Boolean)))if(!kraj.replace(/\s+/g,' ').includes(x))bad('kraj nije predana verzija',x.slice(0,50));
await p.click('[data-r=prije]');if(!(await p.locator('#par').innerText()).includes('Prije ove promjene'))bad('prije');await p.click('[data-r=ponovi]');await p.waitForTimeout(200);
await p.keyboard.press('/');await p.fill('#upit','anket');if(!await p.locator('#nadeno .red').count())bad('pretraga');await provjeri(p,'pretraga');await p.locator('#nadeno .red').first().click();if(await p.locator('#dlg').isVisible())bad('pretraga ostaje');
await p.click('[data-w=opseg]');await provjeri(p,'opseg');await p.locator('[data-opseg=p2]').click();if(await p.locator('#par h2').count()!==1)bad('poglavlje');
await p.click('#biljeg');if(await p.getAttribute('#biljeg','aria-pressed')!=='true')bad('oznaka');
await p.keyboard.press('f');if(await p.locator('#tijek').isVisible())bad('samo tekst');await provjeri(p,'samo tekst');await p.keyboard.press('Escape');
const l=await open(844,'dark',31,390);await provjeri(l,'vodoravno');
console.log('gotovo, lose:',lose);await b.close();process.exit(lose?1:0)})();
