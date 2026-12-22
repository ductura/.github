// node napravi.cjs <WEB>/packages/app/public/ogledni-rad  ->  reprodukcija.html (jedna datoteka, radi bez mreže)
const fs=require('fs'),path=require('path'),og=process.argv[2],iz=n=>fs.readFileSync(path.join(__dirname,'izvor',n),'utf8');
const b64=(f,t)=>`data:${t};base64,`+fs.readFileSync(path.join(og,f)).toString('base64');
const pismo=[['Instrument','InstrumentSans'],['Newsreader','Newsreader']].flatMap(([i,f])=>[['latin',''],['latin-ext',';unicode-range:U+0100-024F,U+1E00-1EFF']].map(([p,r])=>`@font-face{font-family:${i};src:url(${b64(`fonts/${f}-${p}.woff2`,'font/woff2')}) format('woff2');font-weight:400 700;font-display:swap${r}}`)).join('\n');
const app=iz('app.js');
const svi=new Function(fs.readFileSync(path.join(og,'vendor/icons.js'),'utf8')+';return GLYPHS')();
const ikone=Object.fromEntries(Object.entries(svi).filter(([k])=>app.includes(`'${k}'`)));
const uzorak=fs.readFileSync(path.join(og,'sample.js'),'utf8');
fs.writeFileSync(path.join(__dirname,'reprodukcija.html'),`<!doctype html>
<html lang="hr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Reprodukcija, Ductura</title>
<style>${pismo}
${iz('stil.css')}</style></head><body><div id="app"></div>
<script>
// Ikone: Lucide (ISC). Pisma: Instrument Sans i Newsreader (OFL).
const GLYPHS=${JSON.stringify(ikone)};
const LASTA=${JSON.stringify(b64('swallow.svg','image/svg+xml'))};
${uzorak}
${app}</script></body></html>
`);console.log('gotovo');
