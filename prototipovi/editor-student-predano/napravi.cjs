// Student nakon predaje: izvedeno iz paketa editor-nastavnik-predano (izvor se ne mijenja).
const fs=require('fs'),path=require('path');
const src=process.argv[2],out=path.join(__dirname,'dist');
fs.rmSync(out,{recursive:true,force:true});fs.cpSync(src,out,{recursive:true});
let r=fs.readFileSync(path.join(out,'predaja/reader.js'),'utf8').replace(/\r\n/g,'\n');
const rep=(a,b,n=1)=>{const k=r.split(a).length-1;if(k!==n)throw Error(`ocekujem ${n}, nadjeno ${k}: ${a}`);r=r.split(a).join(b)};
rep("'ductura.final-reader.v1.lana.'","'ductura.student-submitted.v1.lana.'");
rep('const key=','const storageName=');rep('read(key)','read(storageName)',4);rep('setItem(key,','setItem(storageName,');rep('e.key===key','e.key===storageName');
rep("<span>·</span>'+M.words(version)","'+M.words(version)");
rep("' riječi<span class=\"fr-ext\">·</span><span class=\"fr-ext\">'","' riječi<span class=\"fr-ext\">'");
rep("'Natrag · '","'Natrag: '");rep('Rezultati · ','Rezultati: ');rep('Izmijenjeni odlomci · ','Izmijenjeni odlomci: ');
r=r.split(' · ').join(', ');
rep("H('Studentica',h(student))","H('Autor',h(student))");
rep("Za razgovor uz određeno mjesto otvori mentorski prikaz.","Možeš ih pročitati i odgovoriti u kartici Komentari.");
rep(`<a class="fr-option" href="../index.html?v=\${version}">\${I('MessagesSquare')} Mentorski prikaz</a>`,`\${B('panel:remarks','Komentari','MessagesSquare','fr-option')}`);
const over=`
// ---- studentski prikaz ----
const STANJE=['ceka','osvrt','dorada'].includes(urlParams.get('stanje'))?urlParams.get('stanje'):'ceka';
const kad='18. prosinca 2026.';
const recenica=(id,poc)=>{const t=content(id,version),e=t.indexOf('.',poc);return M.quoted(id,version,poc,e<0?t.length:e+1)};
if(STANJE==='osvrt')d.published={version,at:kad,body:'Rad je jasno postavljen i lijepo vodi od pitanja do zaključka. Najviše cijenim to što si povezanost odvojila od uzroka.\\n\\nZa obranu pripremi kratko objašnjenje uzorka i razloga zbog kojih zaključci vrijede samo za ispitane studente.',
 items:[['i','feedback','Ograničenje uzorka opisala si pošteno i na pravom mjestu.'],['k','question','Kako bi provjerila je li poziv prijatelja doista potaknuo odlazak na raspravu?'],['m','question','Koliko bi mjerenja tijekom semestra bilo dovoljno i zašto?']].map(([b,type,text])=>({...recenica(b,0),type,text}))};
else d.published=null;
d.notes=[];d.read=[];
if(STANJE==='dorada')panel='fixes';if(STANJE==='osvrt')panel='letter';
const zaDoradu=()=>unresolved().filter(c=>c.task);
const nacrti={};
const NASLOV={ceka:'Rad je predan',osvrt:'Osvrt je stigao',dorada:'Zatražena je dorada'};
const OPIS={ceka:'Nastavnik ga čita. Osvrt će se pojaviti ovdje kad zaključi pregled.',osvrt:'Nastavnik je zaključio pregled '+kad,dorada:'Nastavnik je '+kad+' vratio rad na doradu. Predana verzija ostaje spremljena.'};
const glavno=()=>STANJE==='osvrt'?B('panel:letter','Pročitaj osvrt','Feather','primary fr-mainact'):STANJE==='dorada'?B('nastavi','Nastavi pisati','SquarePen','primary fr-mainact'):B('view:receipt','Potvrda predaje','FileCheck2','primary fr-mainact');
function mast(){
 $('#mast').innerHTML=\`<div class="fr-brand">\${btn('menu','<img width="34" height="31" alt="" src="../swallow.svg"><span>Ductura</span>','fr-logo','Izbornik Ducture')}<i></i><span>Predani rad</span></div>
 <nav aria-label="Prikazi rada">\${[['read','Cijeli rad','BookOpen'],['diff','Usporedba','Columns2'],['receipt','O predaji','FileCheck2']].map(([m,t,i])=>B('view:'+m,t,i,'fr-nav',m===mode?'aria-current="page"':'')).join('')}</nav>
 <div class="fr-actions">\${IB('exports','Download','Preuzmi ili ispiši',19)}\${glavno()}\${IB('menu','Menu','Više mogućnosti',21,'fr-phone')}</div>\`;
 const p=[['contents','Sadržaj','ListTree'],['remarks','Komentari','MessagesSquare']];
 if(STANJE==='osvrt')p.push(['letter','Osvrt','Feather']);if(STANJE==='dorada')p.push(['fixes','Dorada','SquarePen']);
 p.push(['info','Predaja','FileCheck2']);
 const el=$('#pocket');el.style.setProperty('--stupaca',p.length);el.innerHTML=p.map(([a,t,i])=>B('panel:'+a,t,i,'fr-navitem')).join('')
}
function para(id){
 const voices=linked(id),sel=highlight?.block===id;
 return \`<div class="fr-para\${sel?' targeted':''}" id="para-\${id}"><p data-p="\${id}">\${markText(id)}</p>\${voices.length?\`<div class="fr-margin">\${btn('at:'+id,I('MessageSquareText',16)+(voices.length>1?'<span>'+voices.length+'</span>':''),'fr-pin is-voice','Komentari, '+blockName(id).replace(' · ',', odlomak '))}</div>\`:''}</div>\`
}
function endChapter(){return ''}
function manuscript(){
 article.className='fr-sheet';
 article.innerHTML=\`<div class="st-vrh"><div><b>\${NASLOV[STANJE]}</b><span>\${h(M.timeOf(version))}, verzija \${version}</span></div>\${STANJE==='ceka'?'':B('view:receipt','Potvrda predaje','FileCheck2','fr-endmark')}</div>\`+cover()+\`<div class="fr-blocks">\${chapters.map((c,i)=>\`<section class="fr-chapter" id="part-\${i}" data-ch="\${i}"><header><h2>\${label(i)}</h2></header>
 \${c.blocks.filter(([id])=>content(id,version)).map(([id])=>para(id)).join('')}</section>\`).join('')}
 <footer class="fr-colophon"><img src="../swallow.svg" width="23" alt="">Kraj rada</footer></div>\`
}
function receiptCard(){
 return \`<section class="fr-proof"><div class="fr-between"><h2>\${NASLOV[STANJE]}</h2><span class="fr-status">\${I('LockKeyhole',15)} Zaključano</span></div>
 <div class="fr-dateline">\${I('CalendarDays',16)} \${h(M.timeOf(version))}</div>
 <p class="st-opis">\${OPIS[STANJE]}</p>
 <div class="fr-timeline">\${[version-2,version-1,version].map((n,j)=>btn(j===2?'view:receipt':'compare:'+n,\`<b>V\${n}</b><i></i><small>\${h(shortDates[n-1])}</small>\`,j===2?'final':'',j===2?'Otvori potvrdu predaje':'Usporedi V'+n+' s predanom verzijom')).join('')}</div>
 <div class="fr-row st-potvrda">\${B('proof','Preuzmi potvrdu','FileDown','secondary')}\${B('view:receipt','Podaci o predaji','','quiet')}</div></section>\`
}
function toc(){
 return \`<div class="fr-toc">\${chapters.map((c,i)=>\`<div class="fr-tocrow\${i===active?' is-current':''}">\${btn('jump:'+i,\`<span class="fr-num">\${i===6?I('BookMarked',15):short(i+1)}</span><span>\${c.title}</span>\`,'fr-chlink','',i===active?'aria-current="location"':'')}</div>\`).join('')}</div>\`
}
function commentBox(c){
 const a=anchors(c).find(validAnchor),t=nacrti[c.id];
 return \`<section class="fr-record" data-kom="\${c.id}"><span class="fr-tag">\${I(c.resolved?'CheckCheck':'MessagesSquare',15)} \${h(chapterName(c.block))}, \${c.resolved?'riješeno':'otvoreno'}</span>
 \${a?btn('remark:'+c.id,h(a.quote),'fr-quote'):''}<p>\${h(c.body)}</p>
 \${(c.replies||[]).map(r=>\`<p class="fr-reply"><strong>\${r.role==='student'?'Ti':h(teacher)}</strong> \${h(r.text)}</p>\`).join('')}
 \${t!==undefined?\`<label class="fr-field">Tvoj odgovor<textarea rows="3" data-odgovor="\${c.id}" maxlength="3200">\${h(t)}</textarea></label><div class="fr-row">\${B('salji:'+c.id,'Pošalji odgovor','Check','primary',t.trim()?'':'disabled')}\${B('odustani:'+c.id,'Odustani','','quiet')}</div>\`
 :\`<div class="fr-row">\${c.resolved?'':B('odgovori:'+c.id,'Odgovori','MessageSquareText','quiet')}\${a?B('remark:'+c.id,'U radu','ScanText','quiet'):''}</div>\`}</section>\`
}
function osvrtTijelo(){
 const p=d.published;
 return \`<div class="fr-stack"><div class="st-pismo"><b>\${h(teacher)}</b><small>\${kad}</small><p class="fr-letter">\${M.escaped(p.body)}</p></div>
 \${p.items.map((n,i)=>\`<section class="fr-record"><span class="fr-tag">\${I(n.type==='question'?'Speech':'Feather',15)} \${M.types[n.type]}</span>\${btn('osvrt:'+i,h(n.quote),'fr-quote')}<p>\${M.escaped(n.text)}</p><div class="fr-between"><small>\${h(chapterName(n.block))}</small>\${B('osvrt:'+i,'U radu','ScanText','quiet')}</div></section>\`).join('')}
 \${B('shared','Preuzmi osvrt','FileDown','secondary fr-w100')}</div>\`
}
function doradaTijelo(){
 const l=zaDoradu();
 return \`<div class="fr-stack"><p class="fr-fine">Nastavnik traži \${l.length} izmjene. Odaberi stavku i otvorit će se mjesto u radu.</p><ol class="st-popis">\${l.map((c,i)=>\`<li>\${btn('remark:'+c.id,\`<span class="fr-num">\${i+1}.</span><span><b>\${h(c.task)}</b><small>\${h(chapterName(c.block))}</small></span>\`,'st-stavka')}</li>\`).join('')}</ol>
 \${B('nastavi','Nastavi pisati','SquarePen','secondary fr-w100')}</div>\`
}
function panelBody(){
 if(panel==='contents')return toc();
 if(panel==='letter')return osvrtTijelo();
 if(panel==='fixes')return doradaTijelo();
 if(panel==='remarks'){
 const rows=comments().filter(c=>filter==='all'||!c.resolved);
 return \`<div class="fr-stack"><div class="fr-between">\${B('filter:open','Otvoreni: '+unresolved().length,'','quiet '+(filter==='open'?'gold':''),'aria-pressed="'+(filter==='open')+'"')}\${B('filter:all','Svi: '+comments().length,'','quiet '+(filter==='all'?'gold':''),'aria-pressed="'+(filter==='all')+'"')}</div>\${rows.map(commentBox).join('')||'<p class="fr-fine">Nema otvorenih komentara za ovu verziju.</p>'}</div>\`
 }
 return receiptCard()
}
function renderSide(){
 const pills=[['contents','Sadržaj'],['remarks','Komentari',unresolved().length]];
 if(STANJE==='osvrt')pills.push(['letter','Osvrt']);if(STANJE==='dorada')pills.push(['fixes','Za doradu',zaDoradu().length]);
 side.innerHTML=\`<div class="fr-phone fr-dhead"><b>\${panel==='info'?'O predaji':'Moj rad'}</b>\${IB('hideAside','X','Zatvori pregled')}</div>
 <div class="fr-wide">\${receiptCard()}</div>
 \${panel==='info'?'':\`<nav class="fr-side-tabs" aria-label="Pregled rada">\${pills.map(([a,l,n])=>B('panel:'+a,l+(n?\`<span>\${n}</span>\`:''),'','','aria-pressed="'+(a===panel)+'"')).join('')}</nav>\`}
 <div class="fr-sidebody">\${panelBody()}</div>
 <div class="fr-last">\${version===3?'<a class="soft st-link" href="../index.html?prikaz=reprodukcija">'+I('CirclePlay')+'Reprodukcija</a>':''}\${IB('menu','Ellipsis','Ostali alati')}</div>\`;
}
function atBlock(id){
 const t=linked(id);if(!t.length)return;
 dlg(h(chapterName(id))+', komentari',\`<div class="fr-stack">\${t.map(commentBox).join('')}</div>\`,B('dismiss','Zatvori','','soft'))
}
function selection(){}
function menu(){
 dlg('Predani rad',\`<div class="fr-stack fr-list">
 \${option('view:read','BookOpen','Cijeli rad','Zaključana verzija V'+version)}
 \${option('view:diff','Columns2','Usporedba','Razlike između poslanih verzija')}
 \${option('view:receipt','FileCheck2','O predaji','Podaci, potvrda i prethodne verzije')}
 \${option('exports','Download','Preuzmi ili ispiši','Tekst rada i potvrda predaje')}
 \${option('appearance','SunMoon','Postavke čitanja','Sučelje, list i veličina slova')}
 \${version===3?remoteLink('../index.html?prikaz=reprodukcija','CirclePlay','Reprodukcija','Kako je tekst nastajao'):''}</div>\`)
}
function downloads(){
 dlg('Preuzmi ili ispiši',\`<div class="fr-stack fr-list">
 \${option('text','BookOpen','Predani rad','Tekst verzije '+version)}
 \${option('proof','FileCheck2','Potvrda predaje','Datum, oznaka i podaci o radu')}
 \${d.published?option('shared','Feather','Završni osvrt','Osvrt nastavnika'):''}
 \${option('print','Printer','Ispiši rad ili spremi kao PDF','Otvara ispis predane verzije')}</div>\`)
}
function osvjezi(id){renderSide();if(popup.open){const b=comments().find(c=>c.id===id)?.block;if(b)atBlock(b)}
 (popup.open?popup:side).querySelector('[data-odgovor="'+id+'"]')?.focus()}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const [a,k]=b.dataset.act.split(':'),id=+k,c=comments().find(x=>x.id===id);
 if(a==='odgovori'){nacrti[id]='';osvjezi(id)}
 if(a==='odustani'){delete nacrti[id];osvjezi(id)}
 if(a==='salji'&&c&&nacrti[id]?.trim()){c.replies=[...(c.replies||[]),{role:'student',text:nacrti[id].trim()}];delete nacrti[id];osvjezi(id);message('Odgovor je dodan uz komentar.')}
 if(a==='osvrt')locateAnchor(d.published.items[id]);
 if(a==='nastavi')dlg('Nastavi pisati','<div class="fr-stack"><p>Otvara se editor s tekstom verzije '+version+' i popisom izmjena uz njega.</p><p class="fr-fine">Predana verzija '+version+' ostaje zaključana. Kad završiš, predaješ verziju '+(version+1)+'.</p></div>',B('dismiss','Odustani','','soft')+B('dismiss','Otvori editor','SquarePen','primary'))
});
document.addEventListener('input',e=>{const id=e.target.dataset?.odgovor;if(!id)return;nacrti[id]=e.target.value;e.target.closest('.fr-record').querySelector('[data-act^="salji"]').disabled=!e.target.value.trim()});
`;
rep("\ntheme();view('read');","\n"+over+"\ntheme();view('read');");
fs.writeFileSync(path.join(out,'predaja/student.js'),r);
fs.writeFileSync(path.join(out,'predaja/student.css'),`
.fr-inkprint,.engraving{display:none!important}
/* bez kartica: razmak i tanka crta */
#rail{--podloga:var(--bg)}@media(max-width:980px){#rail{--podloga:var(--panel)}}
.fr-proof{background:none;border:0;border-radius:0;border-bottom:1px solid var(--line);padding:2px 2px 20px}
.fr-timeline i{background:var(--podloga);box-shadow:0 0 0 4px var(--podloga)}
.fr-stack:has(>.fr-record){gap:0}
.fr-record{background:none;border:0;border-radius:0;border-bottom:1px solid var(--line);padding:18px 2px}
.fr-stack>.fr-record:last-of-type{border-bottom:0}
.fr-record .fr-reply{background:none;border-radius:0;padding:0 0 0 15px}
/* citat bez obojene lijeve crte */
.fr-quote{border-left:0;padding-left:0;font-style:italic}
.st-opis{font-size:.94rem;line-height:1.45;color:var(--sub);margin:10px 0 0}
.st-potvrda{margin-top:16px;justify-content:space-between}
.st-link{display:inline-flex;align-items:center;gap:8px;text-decoration:none}
.st-pismo{padding:4px 2px 18px;border-bottom:1px solid var(--line)}
.st-pismo b,.st-pismo small{display:block}.st-pismo small{color:var(--muted);font-size:.88rem;margin:2px 0 10px}
.fr-record textarea{width:100%;margin-top:7px;border-radius:8px;border:1px solid var(--line2);background:var(--bg);color:var(--text);font:400 1rem/1.45 var(--ui);padding:10px 12px;resize:vertical}
.fr-record textarea:focus-visible{outline:2px solid var(--gold);outline-offset:-1px}
.st-popis{list-style:none;margin:0;padding:0}.st-popis li{border-bottom:1px solid var(--line)}
.st-stavka{display:flex;align-items:flex-start;justify-content:flex-start;gap:6px;width:100%;text-align:left;padding:14px 2px;border-radius:0;white-space:normal;color:var(--text)}
.st-stavka b{display:block;font-weight:500;line-height:1.42}.st-stavka small{display:block;color:var(--muted);font-size:.88rem;margin-top:4px}
.st-stavka .fr-num{line-height:1.6}.st-stavka:hover b{color:var(--gold)}
.st-vrh{display:none}
#pocket{grid-template-columns:repeat(var(--stupaca,4),1fr)!important}
@media(max-width:980px){.st-vrh{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px var(--inset);border-bottom:1px solid var(--linepaper);font-family:var(--ui)}
.st-vrh b,.st-vrh span{display:block}.st-vrh span{color:var(--ink2);font-size:.88rem;margin-top:2px}.st-vrh .fr-endmark{white-space:nowrap}}
@media(max-width:620px){.st-vrh{padding-left:24px;padding-right:14px}}
`);
const html=fs.readFileSync(path.join(out,'predaja/index.html'),'utf8').replace('src="reader.js"','src="student.js"').replace('<link rel="stylesheet" href="reader.css">','<link rel="stylesheet" href="reader.css">\n<link rel="stylesheet" href="student.css">').replace(/<link rel="preload" href="grad.svg"[^>]*>\r?\n/,'').replace('Nastavnički pregled','Pregled predanog rada').replace('Predani rad · Ductura','Predani rad, Ductura');
fs.writeFileSync(path.join(out,'predaja/student.html'),html);
console.log('ok');
