// Studio nad predanim radom: dijalog, mjesto povratka i poruke s okvirom. Ugrađuje se u reader.js.
const prozor=$('#studio'),okvir=$('#studioOkvir');let spremanS=false,cekaS=null,gumbS=null;
function modelS(){
 const ch=chapters.map((c,i)=>({id:'c'+i,title:c.title,depth:0,blocks:c.blocks.filter(([b])=>content(b,version)).map(([b])=>({id:b,kind:'p',text:content(b,version),chapter:'c'+i,heading:c.title}))}));
 return {host:'teacher',key:'teacher-lana-'+version,teacher:true,canEdit:false,frozen:true,demo:false,title,author:student,mentor:teacher,version:'Verzija '+version,
  history:seq().filter(v=>v<=version).map(v=>({title:'Verzija '+v,version:String(v),when:dates[v-1]})),chapters:ch,blocks:ch.flatMap(c=>c.blocks),rules:[],workTitles:[title],
  sources:ch.at(-1).blocks.map(b=>({id:b.id,name:b.text,who:b.text.split(/[,(]/)[0].trim(),year:(b.text.match(/\b(19|20)\d\d\b/)||[''])[0]}))};
}
function otvoriStudio(k){
 const s=k==='sel'&&captured,b=s?s.block:closestPassage()||blocks[0].id;
 gumbS=document.activeElement;float.hidden=true;hideAside();if(popup.open)popup.close();
 cekaS={studio:'otvori',model:modelS(),theme:look.theme,paper:look.paper,anchor:{id:b,quote:s?s.quote:'',offset:s?s.start:0},alat:k==='live'?'live':'home'};
 prozor.showModal();posaljiS();
}
function posaljiS(){if(!spremanS||!cekaS)return;okvir.contentWindow.postMessage(cekaS,'*');cekaS=null;okvir.focus()}
function zatvoriS(){if(prozor.open)prozor.close();if(gumbS?.isConnected)gumbS.focus({preventScroll:true})}
const traziS=()=>{cekaS=null;if(spremanS)okvir.contentWindow.postMessage({studio:'zatvori'},'*');zatvoriS()};
prozor.addEventListener('cancel',e=>{e.preventDefault();traziS()});
prozor.addEventListener('click',e=>{if(e.target===prozor)traziS()});
prozor.addEventListener('keydown',e=>e.stopPropagation());
addEventListener('message',e=>{
 if(e.source!==okvir.contentWindow||!e.data?.studio)return;
 const m=e.data;
 if(m.studio==='spreman'){spremanS=true;posaljiS()}
 if(m.studio==='zatvori')zatvoriS();
 if(m.studio==='skok'){zatvoriS();locateAnchor(paragraph(m.id))}
 if(m.studio==='pogled'){zatvoriS();({diff:()=>view('diff'),receipt:()=>view('receipt'),review:showReview,preview:()=>preview(false),remarks:()=>showPanel('remarks')})[m.kamo]?.()}
});
okvir.contentWindow.postMessage({studio:'jesi'},'*');
