// Pokreni iz raspakirane mape. Potreban je samo Node.js.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({console,assert,Intl,navigator:{platform:'Linux'},window:{matchMedia(){return {matches:false}}}});
const dir='dist/predaja/';
const html=fs.readFileSync(dir+'index.html','utf8');
for(const [,file] of html.matchAll(/<script defer src="([^"]+)"/g)){
 const script=new vm.Script(fs.readFileSync(dir+file,'utf8'),{filename:file});
 if(file!=='reader.js')script.runInContext(context);
}
for(const [,file] of html.matchAll(/<link [^>]+href="([^"]+)"/g))assert.ok(fs.existsSync(dir+file),file);
vm.runInContext(String.raw`
(()=>{
 const state=prepareDemo(seed()), m=FolioModel, d=m.make(), saved=JSON.stringify(blocks);
 assert.equal(m.words(3),497);assert.equal(chapters.length,7);
 assert.equal(m.changed(2,3).length,16);assert.equal(m.changed(3,3).length,0);
 assert.ok(state.comments.every(c=>anchors(c).every(validAnchor)));
 assert.equal(m.quoted('a',3,4,4),null);assert.equal(m.quoted('a',3,-1,5),null);
 assert.equal(m.quoted('a',3,1,1e6),null);assert.equal(m.quoted('missing',3,0,3),null);
 const a=m.quoted('a',3,0,8);assert.ok(validAnchor(a));assert.equal(m.complete(d,3,'t0'),false);
 d.notes.push({...a,type:'personal',text:'PRIVATE717'});
 assert.equal(m.complete(d,3,'t0'),false);
 d.notes.push({...a,type:'question',text:'Zašto?'},{...a,type:'feedback',text:'  Dobar primjer!  '},
 {...a,version:2,type:'feedback',text:'V2_ONLY'},{...a,quote:'drugda',type:'feedback',text:'WRONG'},
 {...a,type:'feedback',text:'  '},{...a,type:'unknown',text:'NEPOZNATO'});
 d.body='Osvrt <primjer>\nNovi redak';const p=m.publicPreview(d,3);
 assert.equal(p.items.length,2);assert.equal(p.items[1].text,'Dobar primjer!');
 assert.ok(m.complete(d,3,'t1'));assert.equal(m.different(d,3),false);
 d.notes[0].text='PRIVATNO';assert.equal(m.different(d,3),false);
 d.notes[1].text='NOVA VERZIJA';assert.ok(m.different(d,3));d.body='NOVI NACRT';
 assert.equal(d.published.items[0].text,'Zašto?');assert.equal(d.published.at,'t1');
 const review=m.extract(3,'review',d.published),proof=m.extract(3,'proof'),pdfText=m.extract(3,'text');
 for(const out of [JSON.stringify(p),review,proof,pdfText]){
  assert.doesNotMatch(out,/PRIVATE717|PRIVATNO|NOVA VERZIJA|NOVI NACRT|V2_ONLY|WRONG|NEPOZNATO/);
 }
 assert.match(review,/Zašto\?/);assert.match(review,/&lt;primjer&gt;<br>Novi redak/);
 assert.doesNotMatch(m.extract(2,'review',d.published),/Zašto\?/);assert.match(proof,/FPZG-2026-011-V3/);
 assert.doesNotMatch(proof+pdfText,/Zašto\?/);
 for(const ch of chapters)assert.ok(pdfText.includes(esc(ch.title)));
 for(const b of blocks)assert.ok(pdfText.includes(m.escaped(content(b.id,3))));
 assert.equal(JSON.stringify(blocks),saved);
 console.log('Predani rad OK · 7 poglavlja, V2/V3, sidra, privatnost, nacrt, prikaz studentu, izvozi i izvornik.');
})();
`,context);
