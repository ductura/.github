/* node checks.cjs [dist] [optional-DOCX-output] */
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||path.join(__dirname,'dist'));
const script=file=>fs.readFileSync(path.join(root,file),'utf8');
const read=f=>script(f+'.js');
const files=[...script('index.html').matchAll(/<script defer src="([^"]+)"/g)].map(m=>m[1]);
const local=new Map();
const ctx=vm.createContext({console,document:{querySelector(){return {}}},localStorage:{getItem:k=>local.get(k)??null,setItem:(k,v)=>local.set(k,v)},JSZip:require(path.join(root,'vendor/jszip.js')),matchMedia:()=>({matches:false})});
for(const f of files){let code=script(f);new vm.Script(code,{filename:f});if(!['vendor/jszip.js','app.js'].includes(f))vm.runInContext(code,ctx,{filename:f})}
const val=code=>vm.runInContext(code,ctx);
let n=0;
const check=(name,expr)=>{assert.ok(val(expr),name);console.log('OK',name);n++};
check('Učitavanje modula i sintaksa ulazne skripte','typeof checks==="function" && typeof paintPins==="function" && typeof buildOffice==="function" && typeof editAction==="function"');
check('Profili i sastavnice','LEKTA.profiles.length===499 && new Set(LEKTA.profiles.map(p=>p.u)).size===137 && new Set(LEKTA.profiles.map(p=>p.id)).size===499');
check('Razina potvrde','["verified","partial","research"].every((k,i)=>LEKTA.profiles.filter(p=>p.status===k).length===[36,461,2][i])');
check('Postavke i poglavlja','LEKTA.profiles.filter(p=>Object.keys(p.v).length).length===424 && LEKTA.profiles.filter(p=>p.sec.length).length===111');
check('Valjani profili i veze','LEKTA.profiles.every(p=>LEKTA.units[p.u]&&p.kind.length&&p.kind.every(k=>types[k])&&p.src.every(x=>safeURL(x[1])))');
check('Označavanje preporuka','LEKTA.profiles.every(p=>Object.entries(p.v).every(([k,[params]])=>!p.ad.includes(k)&&params&&sfLabels[k]))');
check('7 predložaka za svih 499 profila, bez ponavljanja i s uvodom i zaključkom','LEKTA.profiles.every(p=>Object.keys(blueNames).every(k=>{const a=outlineFor(p,k,["Metodologija","Metodologija"]).map(x=>x.key);return a.length===new Set(a).size&&a.includes("uvod")&&a.includes("end")&&a.includes("methods")}))');
check('Profil FPZG i osnovne granice','profile().id==="fpzg-politologija-diplomski" && limits().min===10000 && limits().max===12000 && limits().refs===15');
check('FPZG primjenjuje pet postavki, margine su preporuka','Object.keys(profile().v).length===5 && !profile().v.margins && form().size===12 && form().spacing===1.5 && form().justify && form().font==="Times New Roman"');
check('FPZ i FPZG imaju različite kratice','pickProfile("fpz","graduate").length===1 && pickProfile("fpz","graduate")[0].id==="fpz-diplomski" && pickProfile("fpzg","graduate").some(x=>x.id===profile().id)');
check('FPZ dobiva podnaslove projekta','outlineFor(byProfile("fpz-diplomski"),"project").some(x=>x.name==="Razvoj rješenja"&&x.depth===1) && !Object.keys(byProfile("fpz-diplomski").v).length');
check('Tema bira prijedlog','suggest("Usporedba izbora","social")==="comparison"&&suggest("Optimizacija prometa","stem")==="project"&&suggest("Utjecaj medija","social")==="empirical"&&suggest("Pregled literature","social")==="review"');
check('Postavke nastavnika ne prelaze na druge studije ili vrste rada','(state.templates[work.profile+"|graduate"]={refs:21}, limits().refs===21 && !setupFor(profile(),"final").refs && !setupFor(byProfile("fpz-diplomski"),"graduate").refs)');
check('Neovisan opći predložak','byProfile("nema").status==="generic" && !Object.keys(generic.v).length && !generic.r.wordMin');
check('Hrvatska slova i opseg','words("Čistoća, riječ-dvije i 34.")===4 && plain("Đurđica Ćorić")==="durdica coric"');
check('Ogledni rad, šest razgovora i tri verzije','work.threads.length===6 && work.versions.length===3 && work.threads.filter(c=>c.state!=="done").length===4');
check('Ogledne veze odgovaraju odlomcima','work.threads.every(c=>c.anchors.every(a=>{let chunk=work.html.split("id=\\""+a.pid+"\\"")[1]?.split("</p>")[0];return chunk?.includes(a.quote)}))');
check('Navod FPZG','citeText(work.sources[1],"351")==="(van Deth, 2014: 351)"');
check('BibTeX i RIS','parseBib("@book{test,author={Test, Ana},year={2025},title={Primjer}}")[0].name==="Primjer" && parseBib("TY  - BOOK\\nAU  - Test\\nTI  - Probni naslov\\nPY  - 2026\\nER  -")[0].year==="2026"');
check('Sigurno umetanje teksta i URL','!safeURL("javascript:alert(1)") && !safeURL("data:text/html,test") && esc("<b>") === "&lt;b&gt;" && !compareWords("<p>","<img>").includes("<img>")');
check('Zaključavanje i mentorski pregled','(mentor=true,!editable())&&(mentor=false,work.frozen=true,!editable())&&(work.frozen=false,mode="read",!editable())&&(mode="write",editable())');
check('Spremanje i zaštita od prepisivanja','save() && readState().works[0].name===work.name && (state.revision++,!save()) && conflict');
check('Ikone i naredbe','Object.values(cmds).every(([icon])=>Boolean(GLYPHS[icon])) && Object.keys(leftTools).every(k=>cmds[k])');
console.log(n,'provjera završeno.');
// A small DOM-shaped fixture isolates the export serializer. This is not a browser test.
if(process.argv[3]){
 const text=s=>({nodeType:3,textContent:s});
 const element=(tag,...children)=>({nodeType:1,tagName:tag.toUpperCase(),style:{},dataset:{},children,childNodes:children,hasAttribute:k=>false,getAttribute:k=>null});
 const foot={...element('sup'),dataset:{foot:'Tekst fusnote čćžšđ & <test>'},hasAttribute:k=>k==='data-foot'};
 const table={...element('table'),caption:element('caption',text('Tablica 1')),rows:[{cells:[element('th',text('Dan')),element('th',text('Broj'))]},{cells:[element('td',text('Petak')),element('td',text('42'))]}]};
 const img={...element('img'),src:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',alt:'Ogledna slika',naturalWidth:1,naturalHeight:1};
 ctx.fixture=element('div',element('h1',text('Provjera izvoza')),element('h2',text('1. Uvod')),element('p',element('b',text('Čćžšđ')),text(' i znakovi < & >'),foot),table,element('figure',img,element('figcaption',text('Slika 1'))));
 val('buildOffice(fixture,form())').generateAsync({type:'nodebuffer',compression:'DEFLATE'}).then(b=>fs.writeFileSync(process.argv[3],b));
}

